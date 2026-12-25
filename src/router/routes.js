import { FLAGSHIP_PROJECTS } from "../data/content";

export function resolveRoute(pathname) {
  const normalized =
    pathname && pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";

  if (normalized === "/") return { type: "home" };

  const project = FLAGSHIP_PROJECTS.find((item) => item.route === normalized);
  if (project) return { type: "caseStudy", project };

  return { type: "notFound" };
}
