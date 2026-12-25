<<<<<<< HEAD
# Ashish Kumar · Portfolio

Open [preview.html](preview.html) in a browser for an offline snapshot. Keep it beside the `app` and `public` folders. It uses system fonts and CSS motion. Edits to the Next.js app do not update the snapshot.

## Run the Next.js site

Use Node.js 22 and npm with access to the npm registry. From the project folder, run

```sh
npm install
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). To check a production build, stop the development server and run

```sh
npm run typecheck
npm run build
npm start
```

## Content and contact

- The original [resume](public/Ashish-Kumar-Resume.pdf) is publicly accessible from the header. It includes a phone number. Review the PDF before publishing.
- Project details, employment, education, certifications, skills and contact links live in `components/content.ts`. The hero and introduction live in `app/page.tsx`.
- Two Paytm case studies describe professional work. The other two cover the academic and independent projects. No GitHub profile, repository or demo URL was listed.
- The form validates input locally and opens a prefilled email draft. The visitor sends it in their email client. No server receives or stores form data.
- The theme preference uses local storage. Clipboard access works on HTTPS or localhost in supported browsers. If permission is denied, the address is selected for manual copying.

## Browser checks

Use the production server for Lighthouse. Test mobile and desktop performance and accessibility, targeting scores above 95 in both categories. Check the menu, wrapping and dialog scrolling at 320, 390, 768 and 1440 CSS pixels. Verify keyboard focus after Escape, both themes, reduced motion, clipboard denial, invalid form fields and draft creation. Cancel the draft to avoid sending an email.
=======
# PortfolioWebsite
Portfolio
>>>>>>> 22c7e314d1051df57473aa00edf9d220f2a63b91
