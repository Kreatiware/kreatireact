import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Regression guard for focus layout shift: a focus/open rule may only grow
 * border-width if the same rule removes the compensation padding, and the
 * resting rule for that element must provide 1px padding.
 */
const FILES = [
  "Input",
  "Textarea",
  "Select",
  "MultiSelect",
  "Calendar",
  "InputGroup",
];

const rules = (css: string) =>
  [
    ...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g),
  ].map(([, selector, body]) => ({
    selector: selector.replace(/\s+/g, " ").trim(),
    body,
  }));

const isFocusRule = (selector: string) =>
  /:focus|--open/.test(selector) && !/:not\(:focus/.test(selector);

describe("form controls: focus does not change box size", () => {
  for (const name of FILES) {
    const css = readFileSync(
      resolve(__dirname, `../src/components/${name}.css`),
      "utf8"
    );
    const all = rules(css);

    it(`${name}.css: focus border-width is compensated by padding`, () => {
      const offenders = all
        .filter(r => isFocusRule(r.selector))
        .filter(r => /border-width\s*:/.test(r.body))
        .filter(r => !/padding\s*:\s*0\s*;/.test(r.body))
        .map(r => r.selector);
      expect(offenders).toEqual([]);
    });

    it(`${name}.css: focus rules do not remove addon/inner padding`, () => {
      const offenders = all
        .filter(r => isFocusRule(r.selector))
        .filter(r => /padding-(left|right)\s*:\s*0\s*;/.test(r.body))
        .map(r => r.selector);
      expect(offenders).toEqual([]);
    });
  }

  it("floating fieldsets/triggers reserve 1px padding at rest", () => {
    const expected: Record<string, string> = {
      Input: ".k-input__fieldset",
      Textarea: ".k-textarea__fieldset",
      Select: ".k-select--floating .k-select__trigger",
      MultiSelect: ".k-multiselect--floating .k-multiselect__trigger",
      Calendar: ".k-calendar--floating .k-calendar__trigger",
    };
    for (const [file, selector] of Object.entries(expected)) {
      const css = readFileSync(
        resolve(__dirname, `../src/components/${file}.css`),
        "utf8"
      );
      const rule = rules(css).find(r => r.selector === selector);
      expect(rule?.body, `${file}: ${selector}`).toMatch(
        /padding\s*:\s*0\.0625rem\s*;/
      );
    }
  });
});
