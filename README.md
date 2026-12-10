# Mailen Cruz portfolio

A static HTML, CSS, and JavaScript site for GitHub Pages. The site uses local fonts, so it needs no package install or build step.

## Edit the portfolio

Open [content.js](content.js) to edit the name, role, bio, email, social links, résumé, demo reel, projects, footage, and archive. Keep the commas and quotation marks when copying entries.

- **Homepage background.** Put a landscape image in `assets/images/` and set `heroBackground.src` to its path. Set `heroBackground.opacity` from `0` (hidden) to `1` (fully opaque) and use `heroBackground.position` to set the part of the image that stays in view as the layout changes.
- **Demo reel.** Set `demoReel.url` to a YouTube or Vimeo link or a file such as `./assets/videos/demo-reel.mp4`. Update `demoReel.poster` to set the local video preview image. For a local video, set `demoReel.captions` to a WebVTT file if available. Each `demoReel.breakdown` entry can include `time`, `title`, `contributions`, `tools`, and a `description` for additional notes or credits. These appear when a visitor selects **Reel Breakdown**.
- **Project artwork.** Replace the three sample project entries below Dragon Kisser with your own projects. Add files to `assets/images/`, update their paths in `projects`, and set each image’s `placeholder` to `false`. Images may include an optional `full` path for higher resolution in the lightbox. Update the `alt` description and `caption` for every new image.
- **Project pages.** Use `description` for a short summary and add sections to `writeup` for the full project page. Each entry takes a `heading` and a `body`. For example, add `{ heading: "My contribution", body: "Describe your role and your process here." }`. Separate paragraphs with `\n\n` inside the body string. Add the software you used to `tools`. To add another project, duplicate a project entry and give it a new, unique `id`. Keep existing IDs stable so shared project links keep working.
- **Discipline tags.** Add `disciplines: ["environment"]` for Environment Art or `disciplines: ["technical"]` for Tech Art to entries in `projects` or `archive`. Use `disciplines: ["environment", "technical"]` for both. The tags appear on cards and project pages, and archive entries match either selected discipline. Untagged work appears under **All**.
- **Footage.** This section is hidden on the homepage. To restore it, remove `hidden` from the `footage` section in `index.html` and add entries to `videos` with a `title`, `url`, and optional `description`.
- **Archive.** Replace the example entries with your own experiments, sketches, or studies. Duplicate an entry to add more, using the same fields as the project list. The sample images are generated artwork and are labeled in the site.
- **Résumé.** Update `profile.resume.file` to point to the downloadable PDF. When replacing it, export each new page as a WebP or PNG in `assets/` and list the paths in `profile.resume.previewPages`, in page order. Update the text version at `profile.resume.previewText` and the link areas in `profile.resume.previewLinks`. Each link uses a page number starting at 1 and `bounds` in `[left, top, width, height]` order, measured as percentages of the page image. Use `text` to match the link’s wording in the plain-text preview.
- **Contact.** Your email and both social links are filled in. The email link opens the visitor’s email client. A contact form that delivers messages would require an external service or backend. This site uses the email link so it can run entirely on GitHub Pages.

Use relative paths starting with `./assets/` so links work under a repository prefix, such as `/portfolio/`, as well as at the root of a user site.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. Press Ctrl+C to stop the server. To test the repository-prefix behavior, run the same command from the repository’s parent directory and open the repository folder from the server.

## Publish on GitHub Pages

1. Commit the site files and push them to `main` on GitHub.
2. In the repository, go to **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. Open the **Actions** tab and run **Deploy portfolio to GitHub Pages** if the initial push ran before Pages was enabled. Subsequent pushes to `main` trigger the workflow automatically.
4. Open the site using the deployment link in **Settings → Pages**.

The workflow uploads `index.html`, `project.html`, `styles.css`, `script.js`, `content.js`, and the `assets/` directory directly to Pages.
