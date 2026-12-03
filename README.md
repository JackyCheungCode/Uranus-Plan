# URANUS Global Growth Playbook

The documentation and operating-knowledge workspace for URANUS global business development.

## Stack

- Docusaurus 3.10.2 (React static documentation framework)
- Markdown / MDX documents versioned in GitHub
- Microsoft Fluent UI React v9 retained for future interactive workspace components
- Supabase Auth + PostgreSQL + Row Level Security planned for identity and operational data
- Cloudflare Pages for static publishing

## Local development

```bash
npm install
npm run start
```

## Production build

```bash
npm run build
npm run serve
```

Docusaurus outputs the static site to `build/`. The GitHub Actions workflow deploys that directory to the `uranus-plan` Cloudflare Pages project.

## Content and security

Markdown is the source of truth and is reviewed through GitHub history. Do not commit internal pricing, customer records, OEM project files, credentials or other restricted business information while the repository is public. Supabase authentication does not protect static files emitted into the public build. Private content requires a private repository and an access-controlled publishing boundary (for example, Cloudflare Access) before it is added.

## Current implementation status

The first phase establishes the Docusaurus shell, information architecture, responsive theme and Markdown publishing structure. Supabase credentials/project binding and database migrations are not active in this release. The legacy forum source is retained but has not yet been migrated into a Docusaurus route.
