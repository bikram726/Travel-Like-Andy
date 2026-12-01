# Motion Design Brief

## Direction

Motion should support a calm editorial reading experience. Use CSS transitions and transforms scoped to the relevant page block. Keep content visible at first render and functional when scripts are disabled.

## Approved effects

- Short hover and focus feedback for CTAs and service-row arrows.
- Gentle hero-image scale on pointer hover where it does not harm cropping or touch behavior.
- Existing smooth anchor scrolling, with the global reduced-motion override honored.

## Do not add

Autoplay video, scroll-jacking, continuous decorative movement, heavy parallax, loading gates, a carousel, or an animation library for a few transitions. Do not introduce Motion for React or GSAP into a Squarespace Code Block unless a later requirement cannot be met with CSS.

## Accessibility and performance

Honor `prefers-reduced-motion: reduce`; do not make focus depend on animation; use short transitions that avoid layout changes; never hide important text until an observer or script runs. Check actual Squarespace rendering, mobile behavior, keyboard operation, and reduced-motion behavior before release.

Architecture details are in [MOTION_ARCHITECTURE.md](MOTION_ARCHITECTURE.md).
