# Simon Hearnden Coaching — website

Built with Next.js (App Router), Tailwind CSS v4 and Framer Motion.
Works fully offline on your own computer. Content is edited in a browser with Decap CMS.

## Run it (offline, on your computer)

Open two terminals in this folder.

Terminal 1, the website:
```bash
npm run dev        # then open http://localhost:3000
```

Terminal 2, the editor:
```bash
npm run cms        # starts the editor's file server on port 8081
```

Then open **http://localhost:3000/admin/index.html** and click **Website content**.
Changes are saved straight into the project files, and the website updates when you refresh.

Stop either server with Ctrl+C.

## Editing the website

1. Open the editor (above).
2. Pick a section, for example *Hero* or *Contact section*.
3. Change the text, or click an image field to upload a photo.
4. Click **Save**, then **Publish**.

Photos are stored in `public/images/uploads`. Keep them under about 2 MB where possible so the site stays fast.

## Building for release

```bash
npm run build      # checks the site and creates an optimised version
npm run start      # serves that version on http://localhost:3000
```

## Going online later

When the site is ready to publish, the editor can be switched to GitHub (so edits from any computer
are saved to a repository and the site rebuilds automatically). The GitHub settings are already in
`public/admin/config.yml`. Set `local_backend: false`, fill in `repo:`, and follow the hosting steps
you choose at that point.

## Where things live

| Path | What it is |
| --- | --- |
| `content/site.json` | All the words, links and image paths the site shows (edited by the editor) |
| `public/admin/config.yml` | Decides which fields appear in the editor |
| `public/admin/` | The editor itself (works offline) |
| `public/images/` | Logo and other fixed images |
| `public/images/uploads/` | Photos uploaded through the editor |
| `components/` | One file per section of the page (layout and animation code) |
| `app/page.js` | The order the sections appear in |
| `app/globals.css` | Colours, fonts and custom animations |
