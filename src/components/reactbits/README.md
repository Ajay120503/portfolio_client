# React Bits components

CircularCarousel and DriftWall were sourced from the official React Bits JavaScript/CSS registry and adapted for this portfolio:

- https://reactbits.dev/components/circular-carousel
- https://reactbits.dev/components/drift-wall

Copyright (c) 2026 David Haz. The original license is included in LICENSE.md.

Portfolio adaptations remove sample content and gradient masks, apply black/lemon styling, expose carousel navigation controls, add edit-selection callbacks and native buttons to the wall, omit repeated tiles from keyboard navigation, and suspend the wall animation while paused, outside the viewport, or in a hidden tab. Consumers provide a static alternative for reduced-motion preferences and empty/single-item states.

## Additional public section components

These official JavaScript/CSS registry components are also included under the same license:

- BlurText: https://reactbits.dev/text-animations/blur-text
- AnimatedContent: https://reactbits.dev/animations/animated-content
- TiltedCard: https://reactbits.dev/components/tilted-card

BlurText uses the existing `framer-motion` installation and supports a semantic wrapper plus static reduced-motion rendering. AnimatedContent omits gradient wipe variants; SectionReveal chooses a static wrapper when reduced motion is enabled. TiltedCard omits gradient glare/edge styling; PortfolioTilt disables glare, shadow, floating, gyroscope input, and entrance motion, and suppresses tilt for reduced motion. These adapters are used on public pages only.

## Catalogue galleries

The projects, services, and education catalogues also use these official registry sources under the included license:

- FlexCarousel: https://reactbits.dev/components/flex-carousel
- CircularGallery: https://reactbits.dev/components/circular-gallery
- AccordionGallery: https://reactbits.dev/components/accordion-gallery
- DepthCarousel: https://reactbits.dev/components/depth-carousel

Portfolio adaptations remove demo records, preserve black/lemon colors without gradient surfaces, add controlled selection and external navigation, render real education content on depth cards, exclude inactive slide content from keyboard focus, and let vertical wheel gestures scroll the page. GPU galleries are loaded only for suitable desktop displays and fall back to native content navigation if unavailable. Mobile and reduced-motion layouts use one full-width DOM card with keyboard, swipe, and previous/next controls. Descriptions remain selectable DOM text with explicit disclosures, rather than being painted into images.
