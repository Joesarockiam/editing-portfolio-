# Joes Arockiam · Video editing portfolio

[View the published site](https://joesarockiam.github.io/editing-portfolio-/) · [Open the repository](https://github.com/Joesarockiam/editing-portfolio-)

This static website runs in a modern browser with JavaScript enabled. It needs no installation, build step or API key. The site loads local images before requesting a video from Google Drive.

## Preview on your computer

1. Extract the ZIP. On Windows, right-click it and choose **Extract All**.
2. Open `index.html` in Chrome, Edge, Safari or Firefox. Keep the other files and the `assets` folder beside it.
3. Try **Play short film**, **All work**, the filters and search. Press play inside the Google Drive player if it pauses at the cover image. **Open in Drive** opens the original video in a new tab if the embed is blocked.
4. Use an internet connection for playback. When the page is opened as a local file, **Copy link** shares the Drive video. After publication it shares the individual portfolio page with that video open.

## Publish using GitHub Pages

1. Sign in and open [Joesarockiam/editing-portfolio-](https://github.com/Joesarockiam/editing-portfolio-). Save a backup of your existing site using **Code → Download ZIP**.
2. Verify the contact details, credits and permission to show the footage publicly, especially any workshop footage with identifiable students. Anyone can see information in a public repository, including the filenames and Drive IDs in `projects.js`.
3. On the **Code** tab, select the `main` branch. Choose **Add file → Upload files** from the top level of the repository.
4. Open your extracted directory, select the six entries below together and drag them into the upload area. Keep the folders intact. Upload the contents directly, leaving the ZIP and any enclosing folder on your computer.

   - `index.html` replaces the current homepage.
   - `styles.css` controls the layout and colours.
   - `app.js` runs the search, filters, player and navigation.
   - `projects.js` lists the videos.
   - `assets/` contains all thumbnails, short film cover, portraits, icons, fonts and font licences.
   - `README.md` contains this guide.

5. Check the upload list for `index.html` at the top level and paths such as `assets/film/e.webp`. Enter a message such as “Update video portfolio” and choose **Commit changes** on `main`. If GitHub requires a pull request, create one and merge it into `main` when ready.
6. Open [Settings → Pages](https://github.com/Joesarockiam/editing-portfolio-/settings/pages). For this package, use **Deploy from a branch**, branch **main**, folder **/(root)**. Save if you changed anything. If these settings are already in place, the commit triggers deployment.
7. Check **Actions** for a successful Pages deployment. Open the [public portfolio](https://joesarockiam.github.io/editing-portfolio-/) in a private window on your computer and phone. Verify that the category filters and a vertical and widescreen video work while signed out of Google. Copy a video link, open it in a new tab and check the contact links.

If the old design remains, refresh the page after deployment finishes. If styling or images are missing, check that the file names match exactly and that the `assets` folder is beside `index.html`. If you use a different site address, update the `og:image` URL in `index.html`.

GitHub documentation covers [uploading files and folders](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) and [configuring the Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Keep videos playable

The collection contains 69 video files across eight categories. Eight are featured. Separate edits and alternate aspect ratios are individually accessible. The original MP4s remain on Google Drive.

Keep each approved file available to **Anyone with the link** as **Viewer**. Check any replacement video in a signed-out window. If a new upload has a new Drive ID, update `driveId` in `projects.js`. Drive availability, processing and viewer settings affect playback. If a video must be withdrawn, revoke access in Drive and remove its entry and thumbnail from the public website.

## Update your work

1. Pick a clear still from a new video. Save a compressed WebP file in `assets/posters/` with a unique name. Keep the subject near the centre because the grid crops covers.
2. In `projects.js`, copy a similar entry inside the array. Keep a comma between entries. Set a unique `slug` using lowercase letters, numbers and hyphens. Existing slugs are used by shared links.
3. Set the visible `title`, `series`, `category` and `duration` in minutes and seconds. Use the original filename for `source`, which is searchable. Use `vertical`, `feed` or `wide` for `shape`. Point `poster` to the new image.
4. Set `driveId` to the part of the Drive sharing link between `/d/` and `/view`. Set `featured` to `true` for a homepage selection. Only use the same `group` value for related versions of the same work. Gallery order follows file order.
5. Preview again, then upload the updated files. New categories and totals are generated from this list. The featured film is identified by the slug `elephants-in-the-village` in `app.js`. If replacing it, update the cover in `assets/film/short-film.webp`, the fallback links, title and duration in `index.html` as well.
6. To update contact information, edit the Instagram links, WhatsApp links, phone numbers and email addresses in the header, introduction and contact area in `index.html`. Check both the visible text and the destinations.

## Update your introduction

The main portrait is `assets/portraits/joes-creative.jpeg`. It also supplies the social sharing image. The About portrait is `assets/portraits/joes.webp`. Edit the name, summary and service text in `index.html`. If you change a photo, check its description, dimensions and mobile crop. Your original video links and thumbnail files are separate from the portraits.

The DM Sans and Manrope font licences are included in `assets/fonts/`.
