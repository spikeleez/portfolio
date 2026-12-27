# Site content

Everything the site shows lives here as JSON, validated at build time. An invalid file fails the build, so it never reaches the published site.

| File | Content |
| --- | --- |
| `projects/<slug>.json` | One project per file. The file name must match `slug`. |
| `site.json` | Name, role, tagline and social links |
| `about.json` | About section |
| `skills.json` | Skill groups |
| `timeline.json` | Career timeline |

## Project format

The schema is `app/lib/content/project-schema.ts`. It exports the option lists (`PROJECT_CATEGORIES`, `PROJECT_STATUSES`, `PLATFORMS`, `LINK_KINDS`, `MEDIA_TYPES`), and adding an entry there adds it to the whole site.

| Field | Type | Notes |
| --- | --- | --- |
| `slug`, `title`, `category`, `status` | text | Required |
| `summary`, `description` | text | Card text and page text |
| `period`, `role`, `team`, `engine` | text | Free text |
| `languages`, `technologies`, `features` | text[] | Icons are picked from the name |
| `platforms` | id[] | From `PLATFORMS` |
| `cover` | `{ src, alt }` | Used on cards and at the top of the page |
| `media` | `{ type, src, poster?, alt, caption }[]` | Ordered gallery mixing images and videos |
| `links` | `{ kind, label, url }[]` | An empty `label` falls back to the kind's label |
| `codeSnippets` | `{ title, language, code }[]` | |
| `featured`, `draft`, `order` | flags, number | Drafts are not published. Lower `order` comes first |

`src` and `poster` are either a path relative to `public/`, such as `media/projects/my-game/cover.webp`, or a full URL. A video `src` can be an uploaded file or a YouTube or Vimeo link. Always render them through `resolveAsset()` from `app/lib/assets.ts`.

## Editing from the site

`/admin` edits `projects/` and the uploads in `public/media/projects/` without touching code. It runs in the browser and commits to `master` through the GitHub API, which starts a deploy.

- **Getting there:** the lock in the footer, or the pencil in the header once a key is saved in that browser.
- **Access:** the owner signs in with a fine-grained personal access token limited to this repository, with `Contents: Read and write`. GitHub checks it on every write. The token stays in the browser (`sessionStorage`, or `localStorage` when "Lembrar neste navegador" is checked) and must never be committed or passed to the build.
- **Drafts** stay off the pages, but their files are public like the rest of the repository.
- **Local testing:** run `node tests/admin/fake-github.mjs`, then `VITE_GITHUB_API=http://localhost:4010 npm run dev`, and open `/admin`. The fake accepts the keys `owner`, `owner-read-only` and `stranger`.
- `VITE_CONTENT_OWNER`, `VITE_CONTENT_REPO` and `VITE_CONTENT_BRANCH` point the editor at another repository or branch.
