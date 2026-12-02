import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Sans `globals: true`, Testing Library ne démonte pas le rendu tout seul entre deux tests.
afterEach(cleanup);
