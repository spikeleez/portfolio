# Site content

Everything the site shows lives here as JSON, validated at build time. An invalid file fails the build, so it never reaches the published site.

| File | Content |
| --- | --- |
| `projects/<slug>.json` | One project per file. The file name must match `slug`. |
| `site.json` | Name, role, tagline and social links |
| `about.json` | About section |
| `skills.json` | Skill groups |
| `timeline.json` | Career timeline |
| `pt/` | Portuguese translations, see below |

## Translations

The texts above are the originals, in English. Each folder named after a locale of `app/lib/i18n/locale.ts` translates them as `{ "English text": "translation" }`:

| File | Translates |
| --- | --- |
| `pt/site.json` | `site.json`, `about.json`, `skills.json` and `timeline.json` |
| `pt/terms.json` | Words that repeat between projects, such as roles and technologies |
| `pt/projects/<slug>.json` | One project. Each paragraph of the description is its own entry |

Text without an entry is shown in English. This also happens when the original changes, so remember to update its key. The interface itself (menus, buttons, labels) is translated in `app/lib/i18n/messages/`.

## Project format

The schema is `app/lib/content/project-schema.ts`. It exports the option lists (`PROJECT_CATEGORIES`, `PROJECT_STATUSES`, `PLATFORMS`, `LINK_KINDS`, `MEDIA_TYPES`), and adding an entry there adds it to the whole site.

| Field | Type | Notes |
| --- | --- | --- |
| `slug`, `title`, `category`, `status` | text | Required |
| `summary`, `description` | text | Card text and page text |
| `lead` | text | Large sentence that opens the page |
| `period`, `role`, `team`, `engine` | text | Free text |
| `languages`, `technologies`, `features` | text[] | Icons are picked from the name |
| `platforms` | id[] | From `PLATFORMS` |
| `cover` | `{ src, alt }` | Used on cards and when the page is shared |
| `media` | `{ type, src, poster?, alt, caption }[]` | Ordered gallery mixing images and videos |
| `highlights` | `{ title, text, media }[]` | Sections of the page. `media` lists the `src` of entries in the gallery, and what no section uses stays in the gallery |
| `clip` | `{ src, mobileSrc?, poster }` | Short silent loop. Featured projects with a clip play at the top of the home page |
| `backdrop` | `{ src, alt }` | Image at the top of the project page. Without it the page uses the clip, the blurred cover or a drawing |
| `callToAction` | text | Closing band that repeats the links |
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
