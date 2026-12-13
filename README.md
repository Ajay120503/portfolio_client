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

The homepage uses the React Bits Circular Carousel with saved projects, drag/swipe support, keyboard arrows, explicit previous/next and pause controls, and links to project detail pages. A single project and reduced-motion preferences use static cards. Empty portfolios do not display sample projects.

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
