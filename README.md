# BAW Studios

Website for BAW Studio, built with Next.js (App Router).

```sh
npm install
npm run dev     # local development
npm run build   # production build
```

## Where things live

| What | File |
| --- | --- |
| Email and social links | `src/lib/site.js` |
| Projects | `src/data/projects.json` |
| Order of projects on /work | `src/data/work-order.json` |
| Client logos | `src/data/logos.json` |
| Styles | `src/app/globals.css` |
| Images, video, fonts | `public/` |

To add a project, add it to `projects.json`, put its slug in `work-order.json`
and place its images in `public/p/`.
