# Build and deployment status

## Changes prepared in this delivery

- Added a shared root layout so public and administration route groups share the same document shell and global styles.
- Preserved the existing English/Arabic route structure and administration route group.
- Added page-specific CSS hero atmospheres for About, Solutions, Publishers, Rights & Provenance, Licensing, and Contact.
- Added progressive-enhancement scroll reveals so page content stays visible if JavaScript or IntersectionObserver is unavailable.
- Improved reduced-motion handling and mobile-menu focus management.
- Added public and administration loading/error/not-found experiences.
- Made the normal production build independent of the source Excel workbook. Run `npm run data:import` explicitly when intentionally regenerating the bundled catalogue files.
- Made the administrator bootstrap script refuse to overwrite an existing administrator.
- Added a distinct catalogue database-unavailable status for the admin dashboard while retaining the public sample-data fallback.
- Removed the legacy TypeScript administrator bootstrap script containing hardcoded credentials.
- Added `public/llms.txt` and updated deployment documentation.

## Verification limitation

A dependency installation was attempted in the build workspace but did not complete before the environment timeout. Consequently, `npm run lint`, `npx tsc --noEmit`, and `npm run build` have **not** been successfully executed here. A direct TypeScript invocation without installed project dependencies reports missing Next.js/React/Node modules, so it is not a meaningful project type-check.

Treat this ZIP as a prepared project handoff, not as a certified production deployment. After extracting it, run:

```bash
npm ci
npm run lint
npx tsc --noEmit
npm run build
```

Resolve any reported issues before deploying. Then configure PostgreSQL, environment variables, DNS, backups, monitoring, and a real enquiry-delivery provider as described in `README.md`.
