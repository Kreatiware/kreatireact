import { describe, expect, it } from "vitest";
import { tokenize, type CodeLanguage } from "../src/components/CodeBlock";

const join = (code: string, lang: CodeLanguage) =>
  tokenize(code, lang)
    .map(t => t.value)
    .join("");

describe("tokenize css", () => {
  it("handles `/` inside rgb() without hanging", () => {
    const code = "a { box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05); }";
    const tokens = tokenize(code, "css");
    expect(tokens).toContainEqual({ type: "plain", value: "/" });
    expect(join(code, "css")).toBe(code);
  });

  it("handles `/` inside calc() without hanging", () => {
    const code = "width: calc(100% / 3);";
    const tokens = tokenize(code, "css");
    expect(tokens).toContainEqual({ type: "plain", value: "/" });
    expect(tokens).toContainEqual({ type: "number", value: "100%" });
    expect(join(code, "css")).toBe(code);
  });

  it("still tokenizes block comments", () => {
    expect(tokenize("/* comentario */", "css")).toEqual([
      { type: "comment", value: "/* comentario */" },
    ]);
  });

  it("keeps `/*` inside a string as a string", () => {
    expect(tokenize('content: "/*"', "css")).toEqual([
      { type: "property", value: "content" },
      { type: "punctuation", value: ":" },
      { type: "plain", value: " " },
      { type: "string", value: '"/*"' },
    ]);
  });

  it("handles a `/` at the start of the text", () => {
    const tokens = tokenize("/ a", "css");
    expect(tokens[0]).toEqual({ type: "plain", value: "/" });
    expect(join("/ a", "css")).toBe("/ a");
  });

  it("handles backticks without hanging", () => {
    const code = "a { content: `x`; }";
    expect(join(code, "css")).toBe(code);
  });
});

describe("tokenize javascript/bash fallback", () => {
  it("handles a digit after `%` without hanging", () => {
    const code = "const x = a%2;";
    expect(join(code, "javascript")).toBe(code);
  });

  it("handles a digit after `#` in bash without hanging", () => {
    const code = "# paso #1";
    expect(join(code, "bash")).toBe(code);
  });
});
