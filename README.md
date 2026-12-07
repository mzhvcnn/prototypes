# Prototypes

Clickable prototypes, published at https://mzhvcnn.github.io/prototypes/.

The site is public: anyone with the link can open it.

Want your own gallery like this? Follow the [guide](GUIDE.md).

## Adding or updating a prototype

1. Make sure the prototype is presented inside an iPhone device frame (every prototype here is). Then export it as a single HTML file. For the CNN paywall project, run `npm run export` in that project.
2. Copy it here as `<slug>/index.html`, for example `cnn-article-paywall/index.html`.
3. Add `<script src="../breadcrumbs.js" defer></script>` just before `</body>` in that file. It shows a breadcrumb trail (Prototypes / Project / Prototype) so people can navigate back to the gallery. It reads the project and title from `prototypes.json`.
4. Optionally add a `<slug>/thumbnail.png` screenshot of the framed phone for the gallery card.
5. Add or update its entry in `prototypes.json` with the slug, project, title, description, author, email, and updated date. Prototypes are grouped by `project` in the side navigation, and a new project name creates a new group. The author and email show as a "Designed by" credit on the card.
6. Commit and push. The site refreshes within a minute or two.

Each prototype gets its own link, for example https://mzhvcnn.github.io/prototypes/cnn-article-paywall/.
