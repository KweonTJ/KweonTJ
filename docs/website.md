# Personal website

The homepage is a static personal introduction for **권택주 / Kwon Taek Ju**. It presents research interests, education, club activity, the 2026 Chungbuk ICT team award, the ICROS 2026 paper, tools and contact details. Descriptions use short bullet lists. The homepage and profile README omit project listings, project metrics, the orbital repository explorer and digital-twin navigation.

## Run locally

No dependencies or build step are required.

```sh
python3 -m http.server 4177 --bind 127.0.0.1
```

Open http://127.0.0.1:4177/. The same files work under the GitHub Pages project prefix at https://kweontj.github.io/KweonTJ/.

## Content

- The biography, education and club details use the existing owner-supplied information in assets/knowledge/profile.mjs. Graduation status, dates and course names have not been inferred.
- The paper citation and summary retain the previously reviewed full-text wording documented in [profile notes](profile.md). The expandable results keep the simulation context and the 0% follower-deck placement result.
- The award entry cites the owner-supplied Veritas Alpha report. It records the team encouragement award and the issuer, with the event date separated from the article publication date. See [profile notes](profile.md#award).
- The interest map is a conceptual illustration. It shows Perception, Learning and Control and is independent of project data.
- Contact remains cbnuai@chungbuk.ac.kr.
- There are no repository counts, progress indicators or invented performance metrics on the homepage.

Existing lab/, simulator/ and assets/knowledge/ files remain for existing direct URLs and source compatibility. The homepage does not load their scripts or link to their project experiences. The original styles.css remains available to those pages; the new homepage stylesheet is isolated in assets/pinea/profile.css. Previously documented project content can be found in repository history and the existing internal reference files.

## Design and interaction

The five palettes — Frost, Fairway, Canopy, Ember and Sand — adapt the color tokens from [hasdfa/pinea-ui-kit](https://github.com/hasdfa/pinea-ui-kit), revision 22be476, under MIT. Its license is included at assets/licenses/pinea-ui-MIT.txt. The layout, accessible native controls, contour illustration and banner are implemented locally in HTML, CSS and JavaScript.

- assets/pinea/palettes.css contains palette tokens.
- assets/pinea/profile.css supplies the responsive layout and card styles.
- script.js handles themes, research-interest tabs, navigation, motion preferences and email copying.
- Theme selection persists in local storage and synchronizes between open tabs. A blocked store leaves selection usable in the current page.
- The interest tabs support arrow keys, Home and End. The selected tab is the single tab stop and labels the description panel.
- On smaller screens, the menu button exposes all navigation items. Escape closes it and restores focus.
- The animated contour field honors reduced motion, the motion button and page visibility. It carries no real-time data.
- Local Manrope fonts use the existing included SIL Open Font License. Korean text uses system fallback fonts.

## Checks

Run the repository tests with Node.js.

```sh
node --test tests/*.test.mjs
node --check script.js
```

For browser verification, check the 320 px, 390 px, tablet and desktop layouts, theme changes and persistence, all three interest tabs, keyboard navigation, publication expansion, menu dismissal and email copying. Also check the site under a path prefix before publishing.

## Deployment

The existing Deploy portfolio to GitHub Pages workflow copies index.html, styles.css, script.js, assets/, lab/ and simulator/ on website changes merged into main. The new palette, icons, banner and license are included through the existing asset-copy step.
