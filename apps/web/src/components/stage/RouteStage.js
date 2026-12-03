"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import LandscapeStrip from "./LandscapeStrip";
import { clearCruise, onDepart, onReset, registerCruise } from "./routeFlight";
import styles from "./RouteStage.module.css";

// Accélération du défilement pendant le vol vers /result.
const FLIGHT_RUSH = 1.1;

// Une seule scène WebGL pour / et /result. La remonter dans le layout évite le flash :
// router.push ne démonte plus le canvas (pas de second chargement des tuiles), et /result
// n'a pas de loading.js — le segment statique préfetché s'échange dans le même commit.
// Le vol vers le résultat démarre avec le scan et reste en croisière jusqu'à la réponse.
// Pendant le vol, LandscapeStrip lit `motion` (pitch + accélération du défilement).
// À l'arrivée, la scène plein écran de la croisière reste le fond de /result.

const HOME = { key: "home", top: 325, height: 413, opacity: 1 };
const RESULT = { key: "result", top: 0, height: 616, opacity: 1 };
const QUIET = { key: "quiet", top: 0, height: 0, opacity: 0 };

const frameFor = (path) => {
  if (path === "/") return HOME;
  if (path === "/result") return RESULT;
  return QUIET;
};

const placeClass = (frame) => {
  if (frame.key === "result") return styles.result;
  if (frame.key === "quiet") return styles.quiet;
  return styles.home;
};

const measure = (frame) => {
  const probe = document.createElement("div");
  probe.className = `${styles.stage} ${placeClass(frame)}`;
  probe.style.transition = "none";
  probe.style.visibility = "hidden";
  document.body.appendChild(probe);
  const rect = probe.getBoundingClientRect();
  probe.remove();
  const box = { w: rect.width, h: rect.height, top: rect.top + window.scrollY, height: rect.height };
  if (frame.key !== "home") return box;
  // Le dépôt mobile dépasse la cote de la bande : le canvas descend jusqu'à son bas.
  const depot = document.getElementById("depot");
  if (!depot) return box;
  const bottom = depot.getBoundingClientRect().bottom + window.scrollY;
  const height = Math.max(box.height, bottom - box.top);
  return { ...box, h: height, height };
};

// Même débord que .full : sous la barre du haut et celle du bas.
const FULL_TOP = "calc(100dvh - 100lvh)";
const FULL_HEIGHT = "calc(200lvh - 100dvh)";

const pinFull = (el) => {
  el.style.position = "fixed";
  el.style.left = "0px";
  el.style.right = "0px";
  el.style.bottom = "auto";
  el.style.width = "100%";
  el.style.opacity = "1";
  el.style.top = "0px";
  el.style.height = "100vh";
  el.style.top = FULL_TOP;
  el.style.height = FULL_HEIGHT;
};

const unpinFull = (el) => {
  el.style.position = "";
  el.style.left = "";
  el.style.right = "";
  el.style.bottom = "";
  el.style.width = "";
};

const fullHeight = () => {
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:fixed;left:0;width:0;visibility:hidden;pointer-events:none;top:0;height:100vh;";
  document.body.appendChild(probe);
  probe.style.top = FULL_TOP;
  probe.style.height = FULL_HEIGHT;
  const h = probe.getBoundingClientRect().height;
  probe.remove();
  return h;
};

// Lent au décollage, vif au milieu, posé à l'arrivée.
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Même vol que la branche : 15 s, caméra sur les 3 premières, pose sur la dernière seconde et demie.
// Si le scan dure plus longtemps, la croisière attend la réponse avant de se poser.
const FLIGHT_MS = 15000;
const DOCK_AT = 0.9;
const DOCK_MS = 1500;

export default function RouteStage() {
  const pathname = usePathname();
  const stageRef = useRef(null);
  const poseRef = useRef(frameFor(pathname));
  const flightRef = useRef(null);
  const [pose, setPose] = useState(poseRef.current);
  const motion = useRef({
    flight: 0,
    rush: 1,
    gps: frameFor(pathname).key === "result" ? 1 : 0,
    detail: false,
    interactive: pathname === "/",
    target: null,
    // 1 sur l'accueil : le haut de la bande est flouté dans le canvas, pas par le compositeur.
    veil: frameFor(pathname).key === "home" ? 1 : 0,
  });
  const goRef = useRef(null);

  goRef.current = (to, snap = false, options) => {
    const el = stageRef.current;
    if (!el) return;
    if (!snap && flightRef.current?.to.key === to.key) return;
    if (!flightRef.current && poseRef.current.key === to.key) return;
    clearCruise();
    if (flightRef.current) cancelAnimationFrame(flightRef.current.raf);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    motion.current.interactive = to.key === "home";

    const place = placeClass(to);

    if (reduce || snap) {
      flightRef.current = null;
      poseRef.current = to;
      setPose(to);
      setExpanded(to.key === "result");
      motion.current.flight = 0;
      motion.current.rush = 1;
      motion.current.gps = to.key === "result" ? 1 : 0;
      motion.current.detail = false;
      el.style.transition = "";
      el.style.opacity = "";
      if (to.key === "result") {
        pinFull(el);
        el.className = `${styles.stage} ${styles.full}`;
      } else {
        unpinFull(el);
        el.style.top = "";
        el.style.height = "";
        el.className = `${styles.stage} ${place}`;
        motion.current.target = measure(to.key === "quiet" ? HOME : to);
      }
      return;
    }

    const fromRect = el.getBoundingClientRect();
    const fromTop = fromRect.top + window.scrollY;
    const fromH = fromRect.height;
    const raw = el.style.opacity || getComputedStyle(el).opacity;
    const fromOpacity = Number.isFinite(parseFloat(raw)) ? parseFloat(raw) : to.opacity;
    const fromGps = motion.current.gps;
    const dest = measure(to.key === "quiet" ? HOME : to);
    // Grille reconstruite au décollage vers l'accueil. Le résultat garde la grille
    // de la croisière : la scène plein écran devient le fond de la page.
    let armed = false;
    const arm = () => {
      if (armed) return;
      armed = true;
      motion.current.target = { w: dest.w, h: dest.h };
    };
    if (to.opacity > fromOpacity) arm();

    el.style.transition = "none";
    unpinFull(el);
    el.style.top = "";
    el.style.height = "";
    el.className = `${styles.stage} ${place}`;
    setPose(to);

    const toResult = to.key === "result";
    const duration = 1000;
    // `detail` resserre le pas et multiplie les particules. Le vol agrandit en CSS.
    motion.current.detail = false;
    if (toResult) setExpanded(true);
    else setExpanded(false);

    const apply = (t) => {
      const done = t >= 1;
      const into = Math.min(1, t / 0.2);
      const intoEased = into * into * (3 - 2 * into);
      const dockT = toResult && t > 0.9 ? (t - 0.9) / 0.1 : toResult ? 0 : t;
      const dock = toResult ? easeInOut(Math.min(1, dockT)) : easeInOut(t);
      motion.current.flight = 0;
      motion.current.rush = done || !toResult ? 1 : FLIGHT_RUSH;
      motion.current.gps = toResult ? intoEased : fromGps * (1 - (done ? 1 : dock));
      if (!toResult && !armed) arm();
      if (done) {
        poseRef.current = to;
        el.style.transition = "";
        el.style.opacity = "";
        flightRef.current = null;
        motion.current.detail = false;
        if (toResult) {
          motion.current.gps = 1;
          motion.current.rush = 1;
          pinFull(el);
          el.className = `${styles.stage} ${styles.full}`;
        } else {
          unpinFull(el);
          el.style.top = "";
          el.style.height = "";
          el.className = `${styles.stage} ${place}`;
          motion.current.gps = 0;
          motion.current.target = { w: dest.w, h: dest.h };
          setExpanded(false);
        }
        return true;
      }
      if (toResult) {
        pinFull(el);
        return false;
      }
      unpinFull(el);
      el.style.top = `${fromTop + (dest.top - fromTop) * dock}px`;
      el.style.height = `${fromH + (dest.height - fromH) * dock}px`;
      el.style.opacity = String(fromOpacity + (to.opacity - fromOpacity) * dock);
      return false;
    };

    const t0 = performance.now();
    // Le vrai scan croise 13,5 s puis se pose en 1,5 s. L'exemple ouvre la page au bout de `flightMs`.
    const cruiseMs = options?.flightMs ?? FLIGHT_MS * DOCK_AT;
    const dockMs = options?.flightMs != null ? 0 : DOCK_MS;
    const flight = {
      to,
      raf: 0,
      phase: "fly",
      landCallback: null,
      dockFrom: 0,
      finish(done) {
        this.landCallback = done;
        if (this.phase === "hold") {
          this.phase = "dock";
          this.dockFrom = performance.now();
          this.raf = requestAnimationFrame(tick);
        }
      },
    };
    const tick = (now) => {
      if (!toResult) {
        const t = Math.min(1, (now - t0) / duration);
        if (apply(t)) return;
        flight.raf = requestAnimationFrame(tick);
        return;
      }
      if (flight.phase === "fly") {
        const t = Math.min(DOCK_AT, ((now - t0) / cruiseMs) * DOCK_AT);
        apply(t);
        if (t >= DOCK_AT) flight.phase = flight.landCallback ? "dock" : "hold";
        if (flight.phase === "dock") flight.dockFrom = now;
        if (flight.phase === "hold") return;
      }
      if (flight.phase === "dock") {
        const p = dockMs <= 0 ? 1 : Math.min(1, (now - flight.dockFrom) / dockMs);
        if (apply(DOCK_AT + p * 0.1)) {
          const done = flight.landCallback;
          flight.landCallback = null;
          done?.();
          return;
        }
      }
      flight.raf = requestAnimationFrame(tick);
    };
    flightRef.current = flight;
    flight.raf = requestAnimationFrame(tick);
    if (toResult) registerCruise((done) => flight.finish(done));
  };

  const blog = pathname.startsWith("/blog") || pathname.startsWith("/guide-import");

  useLayoutEffect(() => {
    if (blog) return;
    goRef.current(frameFor(pathname));
  }, [pathname, blog]);

  useLayoutEffect(() => onDepart((path, options) => goRef.current(frameFor(path), false, options)), []);

  useLayoutEffect(() => onReset(() => goRef.current(HOME, true)), []);

  const atResult = pose.key === "result";
  const quiet = pose.key === "quiet";
  const [expanded, setExpanded] = useState(false);
  const full = expanded || atResult;

  useLayoutEffect(() => {
    motion.current.veil = !blog && !full && !atResult && !quiet ? 1 : 0;
  }, [blog, full, atResult, quiet]);

  useLayoutEffect(() => {
    if (blog) return;
    if (!full) {
      const fitHome = () => {
        if (flightRef.current) return;
        const el = stageRef.current;
        const home = poseRef.current.key === "home";
        const frame = measure(atResult ? RESULT : HOME);
        if (el && home) el.style.height = `${frame.height}px`;
        else if (el) el.style.height = "";
        motion.current.target = { w: frame.w, h: frame.h };
      };
      fitHome();
      const depot = document.getElementById("depot");
      const ro = depot ? new ResizeObserver(fitHome) : null;
      ro?.observe(depot);
      window.addEventListener("resize", fitHome);
      return () => {
        ro?.disconnect();
        window.removeEventListener("resize", fitHome);
      };
    }
    // La fenêtre en pixels réels, avec le pas serré, atteint le plafond de 3,6 M
    // de particules et reconstruit la grille sur le thread principal. On garde
    // l'aire de la bande d'accueil et le format du cadre (barres comprises) :
    // le canvas est ensuite étiré en CSS.
    const home = measure(HOME);
    const cap = home.w * home.h;
    const fit = () => {
      const view = window.visualViewport;
      const w = view?.width ?? window.innerWidth;
      const h = fullHeight();
      const area = w * h;
      const scale = area > cap ? Math.sqrt(cap / area) : 1;
      motion.current.target = { w: Math.max(2, w * scale), h: Math.max(2, h * scale) };
    };
    fit();
    window.addEventListener("resize", fit);
    window.visualViewport?.addEventListener("resize", fit);
    return () => {
      window.removeEventListener("resize", fit);
      window.visualViewport?.removeEventListener("resize", fit);
    };
  }, [full, atResult, blog]);

  useLayoutEffect(
    () => () => {
      if (flightRef.current) cancelAnimationFrame(flightRef.current.raf);
    },
    []
  );

  if (blog) return null;

  return (
    <div
      ref={stageRef}
      className={full ? `${styles.stage} ${styles.full}` : `${styles.stage} ${placeClass(pose)}`}
      aria-hidden="true"
    >
      <LandscapeStrip motion={motion} />
    </div>
  );
}
