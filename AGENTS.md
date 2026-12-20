# QA in Progress development guidance

- Use Astro static output, TypeScript, Tailwind CSS and local Markdown collections. Keep GitHub Pages compatibility; do not introduce a required server.
- Preserve the neutral charcoal and balanced syntax-colour design, with the embedded ai wordmark highlighted and responsive light/dark themes. Use shared tokens in src/styles/global.css. Respect keyboard navigation, visible focus, contrast, and reduced motion.
- Keep articles in src/content/articles. Frontmatter must match the content schema. New editorial drafts should default to draft: true until reviewed.
- Keep all internal links base-aware using url() or articleUrl(). Preserve canonical links, RSS and sitemap.
- Tools should process data on-device wherever feasible. Do not add tracking, external APIs, credentials, or data uploads without approval.
- No proprietary employer/client content. Use synthetic examples and identify hypothetical claims.
- Run npm run check and npm run build, then npm test before delivery. Add tests for new functionality.
- Do not push, deploy, make a repository public, change DNS, or configure the live domain without the user's explicit approval. Deployment is deliberately manual.
