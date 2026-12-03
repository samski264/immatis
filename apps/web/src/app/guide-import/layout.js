import Navbar from "@/components/Navbar";
import { BlogFooter } from "@/components/blog/BlogChrome";
import blog from "@/app/blog/blog.module.css";

const NAV = [
  ["Comment ça marche", "/#comment-ca-marche"],
  ["Guide de l'import", "/guide-import"],
];

export const metadata = {
  title: {
    default: "Guide de l'import",
    template: "%s — Immatis",
  },
  description:
    "Homologation, taxes et papiers d'une voiture achetée dans l'Union. Chaque page part d'une rubrique de la carte grise étrangère.",
};

export default function GuideLayout({ children }) {
  return (
    <div className={blog.shell}>
      <div className={blog.page}>
        <Navbar links={NAV} />
        {children}
        <BlogFooter />
      </div>
    </div>
  );
}
