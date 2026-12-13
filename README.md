# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Interactive portfolio

The homepage and project page share a saved-project showcase with React Bits Circular Gallery and Flex Carousel views, keyboard and previous/next navigation, and links to project detail pages. Mobile screens, reduced-motion preferences, single projects, and unavailable GPU rendering use a full-width native card pager. Empty portfolios do not display sample projects.

Creative Edits opens with a React Bits Drift Wall, with a conventional grid available beside it. Tiles open the photo/video viewer and before/after comparison. Videos use thumbnails or local SVG previews until opened. The wall pauses on hover, when manually paused, outside the viewport, in hidden tabs, and while the viewer is open. Reduced-motion visitors get the static grid.

The skills section is an interactive category/technology explorer. The public cursor uses lemon pointer artwork and contextual DRAG/VIEW indicators on fine mouse pointers; it retains native text and resize cursors, disables the decorative indicator for reduced motion and touch pointers, and does not mount on admin routes.

React Bits source attribution, license, and portfolio modifications are documented in `src/components/reactbits/`. Both effects retain the black/lemon styling without gradient surfaces.

Run interaction checks with `npm test`, lint with `npm run lint`, and build with `npm run build`.

### Content-aware homepage sections

The homepage renders projects, skills, experience, testimonials, services, and education only when they have content. A missing profile also omits the hero. Requests still show loading feedback while pending; settled empty or unavailable collections leave no heading, empty card, or spacer on the homepage. Background refresh errors preserve cached content. Dedicated content pages retain explanatory empty states and retry controls.

Shared public headings use React Bits BlurText, section/card reveals use AnimatedContent, and the hero/about portraits use TiltedCard. These styles use the existing black/lemon palette. Admin layouts are unaffected. The source attribution and adaptation notes live in `src/components/reactbits/README.md`.

### Viewer, contrast, and loading controls

Creative edits open in a full-screen viewer with a contained media stage and an independently scrolling details panel on desktop. On smaller screens, the image and details stack below a sticky control bar. Arrow keys navigate edits, Escape closes the viewer, and comparison/video controls keep their own keyboard behavior. Media failures retain the description and offer the original asset link.

The homepage idea room provides Sketch/Shape/Share previews alongside the portrait. It does not invent project metrics or availability.

`AsyncButton` reserves a shared grid cell for both its idle and busy labels and a fixed icon slot. All admin submit, delete, and refresh controls use it so loading does not change button dimensions. Admin busy icons remain static. Opacity-based white utility remapping was removed; muted text now uses a readable minimum opacity, with contrast regression tests covering black, translucent lemon surfaces, and solid lemon controls.


### Catalogue presentation

Services use Accordion Gallery with a single selected service summary and optional full-description disclosure. Catalogues larger than four services reuse the accordion for subsequent groups. Every feature and description remains available. Mobile service cards occupy the full page width and use swipe/previous/next navigation.

Education uses Depth Carousel for multiple records on desktop, with real text content and an optional description disclosure. Mobile and reduced-motion views show one full-width record at a time, with no 3D scaling or side previews. The three catalogue sections use the same native ContentPager for touch navigation, and mobile galleries extend to the viewport edges while keeping readable internal padding.

### About page identity dossier

The About page uses an editorial profile spread: a typographic chapter heading, a portrait identity card, formatted biography, compact linked personal details, and a highlights strip populated from the existing About/Profile records. Personal notes cycle through saved fun facts with explicit previous/next controls. Empty optional groups are omitted. Availability appears only when enabled, and the résumé action is shown only when a stored résumé URL exists. The desktop portrait stays beside the story; mobile layouts stack into a full-width portrait and single-column details. No new data fields or animation dependencies are required.

### Consistent page headings

Public page titles share the Projects typography, kicker, accent, description, and responsive spacing through `PublicSectionHeading`, including About, Home, article and project details. Admin routes share `AdminPageHeading`, using the Overview typography and a static title with a lemon full stop. Toolbar actions stay in a wrapping `admin-page-header` so titles and actions remain readable on narrow screens.

### Contact, feedback, and long-form reading

Contact pairs a project invitation with a numbered brief, suggested subjects, accessible validation, a stable submit button, and inline delivery feedback. Failed submissions retain the draft; only successful delivery clears it. Availability and social links use saved profile data. Testimonials use a lead quote and signed feedback wall, omitting hidden records and missing ratings.

Article and project detail pages share loading/retry states, working share/copy controls, original-image galleries, and readable long-form typography. A heading index is generated from rendered sanitized HTML or Markdown. Project pages include stored case-study links, tools, and a chapter directory only when those sections have content. Edit descriptions also support sanitized rich text. All layouts retain the single black/lemon theme and stack on narrow screens.

### Mobile section layout

Public layouts use the Experience section’s single-column rhythm below 768px: shared 20px side gutters, full available content width, and wrapping controls. Catalogue cards, hero/About portraits, feedback, contact forms, and reading layouts no longer use conflicting phone width caps or negative side offsets. Contact and testimonials also stack on wider phones. Horizontal category browsing and content pagers remain available inside their section boundaries.
