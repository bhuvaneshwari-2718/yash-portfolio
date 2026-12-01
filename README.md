# YR Analytics

Yashvanth Raj R’s data analytics and business intelligence portfolio. The static site includes four project case studies, a three-module Analytics Lab, a Power BI gallery, SQL and Python examples, and recruiter contact links.

## Local development

Use Node.js 24 and npm. From the existing repository checkout:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For an isolated cloud task, use its existing checkout.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

## Architecture

- `src/data/portfolio.ts` holds professional links, projects, metrics and gallery metadata.
- `src/data/excerpts.ts` holds attributed excerpts from the public SaaS repository.
- `src/pages/` contains the homepage and the shared case-study route.
- `src/components/` contains the reusable dashboard, mobile navigation, lab, gallery and technical showcase.
- `src/styles.css` defines the Tailwind entry point, design tokens, layouts and responsive rules.
- `scripts/seo.mjs` builds static entry points with route metadata for all four case studies so direct loads and social crawlers receive the right document.
- `src/tests/` checks project facts and key interactions.

## Deploy on Vercel

1. Import [bhuvaneshwari-2718/yash-portfolio](https://github.com/bhuvaneshwari-2718/yash-portfolio) in Vercel after the source is pushed to GitHub. Select the Vite preset and use `main` as the production branch.
2. Select Node.js 24, `npm ci` for installation, `npm run build` for the build and `dist` as the output directory. The checked-in Vercel configuration enables clean URLs for direct case-study links.
3. Set `YR_SITE_URL` to the final HTTPS origin, such as `https://your-portfolio.example`. The build uses this value for canonical URLs, the sitemap, robots metadata and social-card URLs.
4. Before promoting to production, verify the homepage and all four direct project URLs in the preview deployment. The build emits a separate HTML file for each case study, and Vercel clean URLs serve those files without the `.html` extension. React Router handles in-app navigation.
5. After the owner approves the original resume for publication, deploy it and verify that View Resume opens the document in a new tab and Download Resume saves the original PDF.

A build without `YR_SITE_URL` omits production-origin metadata and the sitemap.

## Assets and verification

- **Resume** — Add the original PDF as `public/resume.pdf` after the owner explicitly approves publishing any personal contact details it contains, including a phone number or address if present. The PDF becomes publicly retrievable when it is pushed to a public repository or deployed, so obtain approval before either step. The site exposes View and Download when the PDF is served with its proper MIME type. The original resume was unavailable during implementation. Professional details came from the supplied brief.
- **Dashboard exports** — The first five pages of the [public SaaS export](https://github.com/yash-the-ranger/SaaS-Revenue-Churn-Forecasting-Analytics/blob/main/saas_analytics.pdf) are optimized as WebP images in `public/dashboards/`. The export’s sixth page is a recommendations and conclusion page. The homepage total of 12 counts the five SaaS analytical pages, three Airbnb pages and four Zomato pages listed in the brief.
- **Additional screenshots** — Airbnb and Zomato gallery tiles use labeled portfolio previews. Supply approved, cropped report exports to replace them and update the gallery mapping. Review image text, metadata and visible filters for private information.
- **Project references** — SaaS, Airbnb and Zomato link to matched public repositories. Supply an exact public AI Pharma repository URL if one becomes available.
- **Analytics Lab** — Charts use the supplied aggregate metrics. Add detailed time series only when their source and disclosure are verified.
- **Contact** — Email opens the visitor’s mail client. GitHub and LinkedIn go to the candidate’s profiles.
