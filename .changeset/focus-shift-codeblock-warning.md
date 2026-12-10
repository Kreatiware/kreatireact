---
"@kreatiware/react": patch
---

- CodeBlock: fix an infinite loop that froze the tab when the CSS tokenizer met a `/` that does not open a comment (e.g. `rgb(0 0 0 / 0.1)`, `calc(100% / 3)`) or a backtick. The same hang affected JavaScript, TypeScript and Bash with a digit after `%`, `#`, `)` or `"`.
- Form controls: focusing a field no longer changes its size or shifts neighboring fields. Affects Input, InputMask, AutoComplete, Textarea, Select, MultiSelect and Calendar (floating and stacked), and InputGroup addons, in normal, error and success states.
- Kreati theme: `warning` now uses an amber scale (`#d9861a`) instead of the same golden as `accent`.
