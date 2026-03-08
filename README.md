# LinkedIn → Resume

Generate a PDF resume from a LinkedIn profile URL using the PeopleLabs API and react-pdf.

## Project Structure

```
simpleclosure/
├── app/
│   ├── page.tsx              # Client UI: URL input, state, PDF display
│   ├── layout.tsx            # Root layout
│   └── api/
│       └── profile/
│           └── route.ts      # POST handler: PeopleLabs API, base64 image conversion
├── components/
│   ├── ResumePDF.tsx         # react-pdf Document (header, footer, sections)
│   └── PDFSection.tsx        # PDFDownloadLink + PDFViewer wrapper
├── types/
│   └── profile.ts            # Shared TypeScript interfaces
└── .env.local                # API key (not committed)
```

## Main Components

**`app/page.tsx`** — Client component. Renders the URL input form, calls `/api/profile`, and displays the PDF viewer once data is loaded.

**`app/api/profile/route.ts`** — POST handler. Accepts a LinkedIn URL, fetches profile data from the PeopleLabs API, scrapes and base64-encodes the profile photo, and returns a `Profile` object.

**`components/ResumePDF.tsx`** — react-pdf `Document` with styled sections for header, experience, and education. Accepts a `Profile` prop.

**`components/PDFSection.tsx`** — Wraps `PDFDownloadLink` and `PDFViewer` from react-pdf. Handles client-only rendering.

**`types/profile.ts`** — Shared interfaces: `Profile`, `Experience`, `Education`.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- @react-pdf/renderer — browser-side PDF generation
- PeopleLabs API — LinkedIn profile data

## Local Setup

1. Clone the repo and navigate to the project directory.

2. Install dependencies:
   ```sh
   npm install
   ```

3. Create `.env.local` in the project root:
   ```
   PDL_API_KEY=<your_key>
   ```
   I'll send it over via email so you can add it to your `.env.local` file

4. Start the dev server:
   ```sh
   npm run dev
   ```

5. Open http://localhost:3000, paste a LinkedIn profile URL, and click **Generate**.
