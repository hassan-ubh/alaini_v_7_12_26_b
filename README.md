# AlAinI website

Bilingual public website and single-administrator catalogue manager for AlAinI, built with Next.js App Router, React, TypeScript, and Tailwind CSS 4. The public pages use the supplied AlAinI copy in English and Arabic; Arabic pages render right-to-left.

## Requirements

- Node.js 20.9 or newer
- npm 10 or newer
- PostgreSQL for administrator login and approved catalogue imports

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. The root route selects `/en` or `/ar` based on the saved locale and browser language.

## Production build

The normal production build is intentionally independent of the private source workbook. This prevents a missing or locally-held Excel file from breaking a public website deployment.

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

`npm run data:import` is an explicit offline data-preparation command. Run it only when you intentionally want to regenerate the bundled demonstration catalogue from `data/source/books.xlsx`.

Configure `NEXT_PUBLIC_SITE_URL` to the production domain before deployment. Do not commit `.env.local` or any credentials.

## Admin setup

The single-admin area includes:

- `/admin-login` — administrator sign-in
- `/admin` — catalogue overview
- `/admin/import` — upload and validate an `.xlsx` or `.csv` catalogue file
- `/admin/imports` — import history and review
- Draft imports do not change the public catalogue until the administrator approves them

### 1. Configure PostgreSQL

Add a PostgreSQL connection string to `.env.local`:

```env
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
```

### 2. Generate a session secret

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Add the generated value as a server-only variable:

```env
ADMIN_SESSION_SECRET=your-generated-value
```

### 3. Create admin tables and the first admin

```bash
npm run db:admin:migrate
```

Temporarily set these values in `.env.local`:

```env
INITIAL_ADMIN_EMAIL=admin@your-domain.com
INITIAL_ADMIN_NAME=AlAinI Administrator
INITIAL_ADMIN_PASSWORD=use-a-long-unique-password
```

Then run:

```bash
npm run admin:create
```

Remove `INITIAL_ADMIN_PASSWORD` after the command succeeds. Do not store it in the deployment environment.

### 4. Enable catalogue imports

```bash
npm run db:catalogue:migrate
```

Open `/admin/import`, upload an Excel workbook or CSV file, review the validation report, and approve the import. The direct upload limit is 3.75 MB.

- Excel workbooks may use one publisher per worksheet; worksheet names are used as a fallback publisher value.
- CSV files should include a `Publisher` column.
- A CSV header template is available at `/templates/alaini-catalogue-import-template.csv`.
- Uploading creates a draft. It does not publish or activate the data automatically.

## Catalogue data

The bundled catalogue is demonstration data for development. The public Knowledge Collections page labels it as sample data until an administrator activates a verified import. The June 2026 catalogue figures are shown separately as a dated reference snapshot, not as live totals or rights clearance.

Before launch, confirm that the June 2026 snapshot figures are approved for publication. Add total word count, publication-type percentages, and separate psychology and mathematics figures only after verification. Confirm rights and delivery readiness separately for requested titles.

## Enquiry forms

Buyer and publisher forms prepare a prefilled email to `cs@alaini.ae` in the visitor's email application. They do not store submissions in PostgreSQL or send data to a server. Visitors must send the prepared email to complete an enquiry.

## Design system and reusable components

- Global tokens are in `app/globals.css` under `:root`: colors, fonts, content width, radius, shadow, and section spacing.
- The Tailwind amber utility scale is mapped to the site’s brass palette in the same file.
- Shared editorial primitives are in `components/content-page.tsx`.
- Reusable page composition is in `components/editorial-page.tsx`.
- Locale copy lives in the page content and `messages/en.json` / `messages/ar.json` for shared site UI. Keep both locale dictionaries aligned when changing shared labels.

## SEO, AEO, and GEO foundations

The project includes localized page metadata, canonical and alternate-language URLs, Open Graph and Twitter metadata, sitemap and robots routes, Organization and WebSite structured data, and FAQ structured data for licensing. Structured data describes only claims present in the supplied website copy. Keep page content factual and update metadata when page copy changes.

## Verification note

The project syntax checks completed for TypeScript/TSX files and standalone scripts in the preparation environment. A dependency installation did not complete before the environment timeout, so a full ESLint run, type check with installed dependencies, and Next.js production build remain to be run after extraction. See `BUILD-AND-DEPLOY-STATUS.md`.

## Production launch checklist

- Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain.
- Set `DATABASE_URL` and `ADMIN_SESSION_SECRET` as server-only production variables. Use a unique random session secret of at least 32 bytes.
- Run the administrator and catalogue migrations against the production database before enabling the admin workflow.
- Create the first administrator through `npm run admin:create` in a secure environment, then remove `INITIAL_ADMIN_PASSWORD` immediately. Never commit `.env.local`.
- Keep the source workbook and raw publisher data out of public web assets and deployment artifacts unless publication is explicitly approved.
- Upload a workbook as a draft, inspect validation, and approve only after rights, data quality and publication scope have been confirmed.
- The current enquiry form prepares an email draft in the visitor's email application. It does not send or store submissions automatically; configure a server-side email/submission provider before representing it as a submitted web form.
- Verify `/en`, `/ar`, `/en/collections`, `/ar/collections`, `/admin-login`, `/admin`, 404 routes, error recovery, keyboard navigation, mobile layouts and production logs before launch.
- Configure database backups, restore testing, monitoring and an operational incident contact.

## Important production boundary

This repository provides the application code and deployment foundations. A ZIP alone cannot provision PostgreSQL, verify domain/DNS, configure email delivery, confirm publisher permissions, or prove a live production deployment. Complete the checklist above and run the build/test commands in the target environment before switching production traffic.
