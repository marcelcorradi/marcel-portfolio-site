import type { ComponentType } from "react"
import type { RouteObject } from "react-router"
import Home from "./pages/Home"
import { RootLayout } from "./components/root-layout"

/**
 * Every page but the Home is its own chunk, so the Home doesn't download the
 * Markdown renderer, the carousel and every case's figures. main.tsx loads the
 * landing route's chunk before the first render (see there for why).
 */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await load()).default,
})

/**
 * The route tree, shared by the browser (main.tsx) and the build's server
 * render (entry-server.tsx). Which of these get their own HTML file, and which
 * go in the sitemap, is decided in entry-server.tsx's listRoutes().
 */
export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/cases", lazy: page(() => import("./pages/CasesList")) },
      { path: "/cases/:slug", lazy: page(() => import("./pages/CasePage")) },
      { path: "/tools", lazy: page(() => import("./pages/Tools")) },
      // WCAG 2.2 reference (2026-12-17). The slugs are URLs: frozen once live.
      { path: "/tools/wcag", lazy: page(() => import("./pages/WcagHub")) },
      { path: "/tools/wcag/:slug", lazy: page(() => import("./pages/WcagCriterion")) },
      { path: "/services", lazy: page(() => import("./pages/Services")) },
      // The slug is the URL: frozen once live (see src/content/services.ts).
      {
        path: "/services/:slug",
        lazy: page(() => import("./pages/ServicePage")),
      },
      // Linked from the Chrome Web Store listing: the path must stay stable.
      {
        path: "/design-audit/privacy",
        lazy: page(() => import("./pages/DesignAuditPrivacy")),
      },

      // Portuguese (decided 2026-12-05). The same pages: RootLayout reads the
      // language from the /pt prefix, and the pages resolve the Portuguese
      // slugs back to the English keys (src/i18n/paths.ts). The segment names
      // here must match src/i18n/slugs.ts.
      { path: "/pt", element: <Home /> },
      { path: "/pt/cases/:slug", lazy: page(() => import("./pages/CasePage")) },
      { path: "/pt/ferramentas", lazy: page(() => import("./pages/Tools")) },
      { path: "/pt/ferramentas/wcag", lazy: page(() => import("./pages/WcagHub")) },
      {
        path: "/pt/ferramentas/wcag/:slug",
        lazy: page(() => import("./pages/WcagCriterion")),
      },
      { path: "/pt/servicos", lazy: page(() => import("./pages/Services")) },
      {
        path: "/pt/servicos/:slug",
        lazy: page(() => import("./pages/ServicePage")),
      },

      // Anything else: a typo, a stale link, or a deep link to a case that
      // no longer exists. Must stay last.
      { path: "*", lazy: page(() => import("./pages/NotFound")) },
    ],
  },
]
