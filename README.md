# Demark landing page

[demark.md](https://demark.md) introduces the [Demark Swift package](https://github.com/steipete/Demark).
The page and the Swift example live in `app/page.tsx`. Check engine and platform
claims against the [package documentation](https://github.com/steipete/Demark#choose-an-engine).

## Local development

Use Node.js 22 or newer and the pnpm version pinned in `package.json`.
Next.js downloads Mona Sans from Google Fonts during the build.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

With reduced motion enabled, the page skips the floating symbols and section
fades. Toggle the system preference while the page is open to check that the
change takes effect immediately. At 320px wide, the Swift error name should
wrap inside its card and the code sample should scroll horizontally.

## Verification

Run `pnpm check` before opening a pull request. It builds the production site,
checks formatting and types, runs Oxlint, and starts a temporary server on a
loopback port for the HTTP smoke tests. CI runs the same checks on Node.js 24.
Use `pnpm test` to repeat the smoke tests against an existing build.

The original icons in `public/` are all 1024 pixels square. Next.js prerenders
the sizes in `app/icons/[name]/route.ts` at build time. Keep `app/layout.tsx` and
`public/site.webmanifest` in sync with that list. The tests compare icon and Open
Graph dimensions with the PNG headers and check the project links, bundles and
missing-page response.

The newsletter form in `components/newsletter-form.tsx` posts directly to
Buttondown so it can show its verification page. The tests check the form,
email field and hidden values locally without submitting an address.
