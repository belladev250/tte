# Through Their Eyes — website

Single-page site for the Through Their Eyes participatory photography and storytelling project. Built with Next.js (App Router) and TypeScript.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Deploys to Vercel as-is: import the repo, no settings needed.

## Where things live

- `app/page.tsx`: the page, assembled from sections
- `app/layout.tsx`: fonts (Fraunces + Hanken Grotesk via `next/font`) and metadata
- `app/globals.css`: all styles and the colour palette (`--g0` to `--g5`, `--teal` and `--dark` at the top)
- `components/`: one file per section (`Hero`, `WhoWeAre`, `Journey`, `WhatWeCreate`, `Approach`, `Support`, `Footer`)
- `components/useScrollProgress.ts`: the scroll-driven word reveal and film strip
- `public/img/`: team portraits

## Editing

- **Portraits in the hero**: change the `portraits` list in `components/Hero.tsx`.
- **The six outputs**: edit the `outputs` list in `components/WhatWeCreate.tsx`.
- **Colours**: change the variables at the top of `app/globals.css`.

All motion turns off for visitors who have "reduce motion" switched on.
