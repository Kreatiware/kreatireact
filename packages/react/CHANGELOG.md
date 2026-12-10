# @kreatiware/react

## 1.4.1

### Patch Changes

- f24efcd: - CodeBlock: fix an infinite loop that froze the tab when the CSS tokenizer met a `/` that does not open a comment (e.g. `rgb(0 0 0 / 0.1)`, `calc(100% / 3)`) or a backtick. The same hang affected JavaScript, TypeScript and Bash with a digit after `%`, `#`, `)` or `"`.
  - Form controls: focusing a field no longer changes its size or shifts neighboring fields. Affects Input, InputMask, AutoComplete, Textarea, Select, MultiSelect and Calendar (floating and stacked), and InputGroup addons, in normal, error and success states.
  - Kreati theme: `warning` now uses an amber scale (`#d9861a`) instead of the same golden as `accent`.

## 1.4.0

### Minor Changes

- 29d9cd6: Add `[data-kreati-theme="light"]` alongside `:root` so the light theme can be scoped to a container for isolated previews, matching the other themes.

## 1.3.5

### Patch Changes

- c8350c1: Reserve the SideMenu selection background for top-level items. Nested selections use the active text color and weight, while expanded subsections keep their neutral styling.

## 1.3.4

### Patch Changes

- 5567bc7: fix: restore Select/MultiSelect min-width via `--kreati-select-min-width` token, override it in DataTable paginator, filter panel and editing cells, and apply `style` prop in stacked variant
  fix: Input, Textarea, Select, MultiSelect, Calendar, TextEditor and AutoComplete keep error/success border and icon color on focus/open instead of falling back to primary

## 1.3.3

### Patch Changes

- 040b398: Harden SVG and rich-text sanitization, and remove unnecessary HTML parsing from DataTable printing.

## 1.3.2

### Patch Changes

- a108c2c: fix: remove hardcoded min-width from Select, MultiSelect and Calendar

## 1.3.1

### Patch Changes

- fdb4d98: chore: add changeset for initial npm publish

## 1.3.0

### Minor Changes

- 1c68567: feat(react): add loading states to button, selects, dialog and file upload

## 1.2.0

### Minor Changes

- 4a593d8: feat(all): update react version

## 1.1.0

### Minor Changes

- 948b69d: fix datatable types

### Patch Changes

- 14bd0d0: fix types datatable

## 1.0.0

### Major Changes

- 8e582b8: chore(all): release packages private

## 0.23.0

### Minor Changes

- 6eca530: feat(charts): add gantt
- 6b7cdeb: feat(react+icons): add icons, add qrcode, barcode, doc viewer componentes
- 03fe263: feat(react): Add Kanban, fix them graphs variables

## 0.22.0

### Minor Changes

- ba44441: feat(charts): add specialized charts, fix esports
- da83ad7: fix(react): fix security issues

## 0.21.0

### Minor Changes

- f5c762a: feat(charts): add radial charts

## 0.20.0

### Minor Changes

- 7afc3ed: feat(charts: add Mixed chart logic
- fd316f3: feat(charts): add area chart, scatterChart, Mixed Chart

## 0.19.0

### Minor Changes

- fc616ea: feat(charts): add Barchart

## 0.18.0

### Minor Changes

- 498723d: feat(charts): add chart core, linechart

### Patch Changes

- 3d07b4a: fix(eslint): eslint fixes

## 0.17.0

### Minor Changes

- a5cd63a: fix(react): fixes in code on components, add avatar group, add missing props"

### Patch Changes

- ed8b9ae: fix(all): eslint and prettier fixes

## 0.16.0

### Minor Changes

- a8f3282: fix(react+icons): add icons used by text editor, update docs, update texts editors

## 0.15.0

### Minor Changes

- 2e94590: add text Editor inicial config, fix on inputs and select sizes poopover

## 0.14.0

### Minor Changes

- 633b501: feat(all): add carousel, empy state, hooks, segmented controls, fixes in general
- acbb84a: fix(react+layout): update desing patterns and fixes

## 0.13.0

### Minor Changes

- ee13222: feat(react): add themes, fix datatable
- 010f83d: feat(react): new build

## 0.12.1

### Patch Changes

- 56c7dac: patch , rename and change packages

## 0.12.0

### Minor Changes

- 385fee6: feat(react): add datatable and icons
- 0aa0a47: feat(react+icons): add misc componentes, autocomplete, button groups, forms components"

## 0.11.0

### Minor Changes

- 8c37a4a: feat(react+icons): add feedback , misc components, icons svg

## 0.10.0

### Minor Changes

- 2215a32: feat: add menu components
- 9e416d3: feat(react): add panels and surfaces components

## 0.9.1

### Patch Changes

- fe7b623: add style to componentes, change menuitem

## 0.9.0

### Minor Changes

- dbc0161: feat(icons+react): add overlay components and system (tooltip, dialog, drawer)

## 3.0.0

### Minor Changes

- f297831: feat: add forms components

### Patch Changes

- Updated dependencies [f297831]
  - @kreatiware/icons@0.6.0

## 2.0.0

### Minor Changes

- 2d64ede: chore: add aria , forward ref, iso requirements, update q rules

### Patch Changes

- Updated dependencies [2d64ede]
  - @kreatiware/icons@0.5.0

## 1.2.0

### Minor Changes

- 826d7a7: feat hero section, add multiple gradient support and angle

## 1.1.0

### Minor Changes

- 4b63357: feat, add actiosn to dynamic svg, fix opactiy drawer nav bar

## 1.0.0

### Minor Changes

- 2744920: Add mobile responsive support: NavigationBar hamburger menu with glass drawer, HeroSection responsive layouts for split and split-full modes

### Patch Changes

- 2744920: add times and hamburguer icons, add mobile support
- Updated dependencies [2744920]
- Updated dependencies [2744920]
  - @kreatiware/icons@0.4.0

## 0.7.0

### Minor Changes

- 712c3f4: feat: add dynamicsvg, fix on colores hero section

## 0.6.2

### Patch Changes

- a9145da: fix: hero section, add background colors and glass color

## 0.6.1

### Patch Changes

- fix

## 0.6.0

### Minor Changes

- feat: add button, chip, badge, herosection full split

## 0.5.0

### Minor Changes

- be25053: add badge and herosection

### Patch Changes

- Updated dependencies [be25053]
  - @kreatiware/icons@0.3.1

## 0.4.0

### Minor Changes

- Add Badge component with 6 variants (primary, secondary, success, warning, error, outline), 3 sizes and icon support
- Add HeroSection component with:
  - Layout modes: single (centered) and split (content + media)
  - Background options: solid, gradient, image with overlay
  - Glassmorphism effect on content container
  - Responsive design with mobile collapse
  - Size variants: sm, md, lg, fullscreen
  - Alignment: left, center, right
- Add Storybook stories for Badge and HeroSection

## 0.3.0

### Minor Changes

- Add chevron
- Add MenuItem interface and enhance NavigationBar
  - Implement universal MenuItem interface for reusable navigation
  - Add NavigationBar component with MenuItem support
  - Include icons, submenus, router integration, and state management
  - Add comprehensive JSDoc documentation
  - Update all packages to 0.2.0

## 0.2.0

### Minor Changes

- Add universal MenuItem interface for navigation components
- Enhance NavigationBar with MenuItem support including:
  - Icon support for navigation items
  - Submenu indicators and nested items
  - Custom onClick handlers
  - Router integration (Next.js, React Router)
  - Active/disabled states
  - Custom targets and data attributes
- Add comprehensive JSDoc documentation
- Add navigation types for reusable menu structures

### Breaking Changes

- NavigationBar now uses `leftItems`/`rightItems` instead of `leftLinks`/`rightLinks`
- NavigationBar props structure changed to support MenuItem interface

## 0.1.0

### Minor Changes

- Initial release with Button component
- CSS variables system with custom color palette
- TypeScript support with complete type definitions
