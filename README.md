# Swapnil Pathak — Portfolio, Work, Tutorials & Blog (`linpaws.net`)

Built with **Next.js App Router**, **Tailwind CSS v4**, and **MDX** (`contentlayer2`). Configured for static export to **GitHub Pages** today and structured to expand to server-rendered authentication and paid courses later without rewriting content.

## Authoring Content (Markdown / MDX)

| Section | Folder / File | What to add |
| :--- | :--- | :--- |
| **Blog / Writeups** | `data/blog/*.mdx` | Drop a new `.mdx` file with `title`, `date`, `tags`, `summary`, and `draft: false`. |
| **Tutorials** | `data/tutorials/<series>/*.mdx` | Add lessons with `series`, `seriesSlug`, `chapter`, `order`, `level`, `tier`, and `draft`. Sidebar and prev/next navigation update automatically. |
| **Work & Education** | `data/work/*.mdx` | Add roles or degrees with `role`, `company`, `startDate`, `endDate`, `category` (`experience` \| `research` \| `education`), `order`, and `skills`. |
| **Projects** | `data/projectsData.ts` | Add project cards with `category`, `tags`, `href`, and `repo`. |
| **About & CV** | `data/authors/default.mdx` & `public/static/docs/cv.pdf` | Update your bio or replace `cv.pdf`. |
| **Images** | `public/static/images/` | Reference images in Markdown as `![alt](/static/images/...)`. |

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

Build the static export locally (writes to `./out`):

```bash
npm run build:static
```

## Deploying to GitHub Pages

1. Merge `redesign/nextjs` into `master`.
2. In your GitHub repo go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` builds `./out` (including `public/CNAME` for `linpaws.net`) and deploys automatically on every push to `master`.

## Phase 2: Expanding to Login & Paid Courses

When ready to gate paid lessons behind login and Stripe/Lemon Squeezy/Paddle:

1. Deploy in server mode (`npm run build && npm run serve`, without `EXPORT=1`) on Vercel, Google Cloud Run, or another Node host.
2. Move paid lessons to a server-only directory (outside `public/`) and gate `/courses/[...slug]` in a Server Component after verifying the user's session and enrollment.
3. Add authentication (Better Auth / Clerk / Firebase Auth) and payment webhook handlers under `app/api/`.
