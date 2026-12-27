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
