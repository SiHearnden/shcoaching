# Simon Hearnden Coaching — website

Built with Next.js (App Router), Tailwind CSS v4 and Framer Motion.
Works fully offline on your own computer.

## Run it (on your computer)

```bash
npm run dev        # then open http://localhost:3000
```

Stop the server with Ctrl+C.

## Editing the website

All the words, links and image paths are in `content/site.json`. Open it in any text editor,
change the text inside the quotation marks, save the file, and refresh the browser.

The policy pages (privacy, cookies and terms) are in `content/legal.json`.

Keep the quotation marks and commas in place. A missing comma or quotation mark stops the site from building.

## Building for release

```bash
npm run build      # checks the site and creates an optimised version
npm run start      # serves that version on http://localhost:3000
```

## Where things live

| Path | What it is |
| --- | --- |
| `content/site.json` | All the words, links and image paths the site shows |
| `content/legal.json` | The privacy, cookie and terms pages |
| `public/images/` | Logo and other images |
| `components/` | One file per section of the page (layout and animation code) |
| `app/page.js` | The order the sections appear in |
| `app/globals.css` | Colours, fonts and base styles |
