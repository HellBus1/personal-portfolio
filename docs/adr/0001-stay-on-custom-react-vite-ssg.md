# Stay on custom React + Vite SSG pipeline

The portfolio uses a zero-dependency React 18 + Vite SSR pre-rendering step (`scripts/prerender.js`) deployed as static files to Cloudflare Pages. Rather than migrating to a meta-framework during the portfolio overhaul, we chose to keep this stack and fix its architectural defects in-place (consolidating SEO metadata into a single source of truth, splitting non-critical routes, removing unused DaisyUI bloat, and fixing hydration/head bugs). Keeping the existing pipeline avoids migration risk and preserves full React interactivity while achieving the same static HTML, SEO, and Core Web Vitals outcomes.

## Considered Options

- **Migrate to Astro**: Better out-of-the-box static HTML and smaller default JS payload, but requires rewriting all React components, MDX integration, routing, and theme state for marginal gain on a 7-route site once unused DaisyUI and eager bundles are pruned.
- **Migrate to Next.js**: Adds framework weight, adapter complexity on Cloudflare Pages, and ongoing upgrade churn for a purely static portfolio with no server runtime needs.
