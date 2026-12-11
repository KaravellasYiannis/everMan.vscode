const assert = require("node:assert/strict");
const { test } = require("node:test");
const { contributes } = require("../package.json");
const { getPalette } = require("../dist/palette");
const { renderTheme, variants } = require("../dist/theme");
const { getWorkbench } = require("../dist/workbench");
const { getChrome } = require("../dist/workbench/chrome");

const defaults = Object.fromEntries(Object.entries(contributes.configuration.properties)
  .map(([key, { default: value }]) => [key.slice("everMan.".length), value]));

const themeColors = {
  dark: { background: "#1f2624", foreground: "#d4bb92", keyword: "#e67e80", enumMember: "#7fbbb3" },
  light: { background: "#ccd9cf", foreground: "#3b4349", keyword: "#8f312f", enumMember: "#225673" },
  original: { background: "#2d353b", foreground: "#d3c6aa", keyword: "#e67e80", enumMember: "#7fbbb3" },
};

for (const [index, variant] of variants.entries()) {
  const type = variant === "light" ? "light" : "dark";

  test(`${variant}: bundled theme uses the expected colors in VS Code highlights`, () => {
    const contribution = contributes.themes[index];
    const theme = require(`../${contribution.path}`);
    const expected = themeColors[variant];
    assert.deepEqual(theme, JSON.parse(renderTheme(defaults, variant)));
    assert.deepEqual(theme, JSON.parse(renderTheme({ ...defaults, darkContrast: "hard", lightContrast: "soft" }, variant)));
    assert.equal(theme.name, contribution.label);
    assert.equal(theme.type, type);
    assert.equal(contribution.uiTheme, type === "dark" ? "vs-dark" : "vs");
    assert.equal(theme.colors["editor.background"], expected.background);
    assert.equal(theme.colors["editor.foreground"], expected.foreground);
    assert.equal(theme.tokenColors.find(({ name }) => name === "Keyword").settings.foreground, expected.keyword);
    assert.equal(theme.semanticTokenColors["enumMember:typescript"], expected.enumMember);
  });

  test(`${variant}: modern colors follow the palette and selected workbench`, () => {
    const palette = getPalette(variant);
    const bases = Object.values(palette).map((value) => value.slice(0, 7));
    for (const workbench of ["material", "flat", "high-contrast"]) {
      const options = {
        ...defaults,
        [`${type}Workbench`]: workbench,
        [`${type}Cursor`]: "purple",
        [`${type}Selection`]: "green",
        highContrast: workbench === "high-contrast",
      };
      const legacy = {
        ...getWorkbench(options, type, palette),
        ...getChrome(palette),
      };
      const { colors } = JSON.parse(renderTheme(options, variant));
      for (const [key, value] of Object.entries(colors)) {
        if (key in legacy) assert.equal(value, legacy[key], key);
        else {
          assert.match(value, /^#[0-9a-f]{6}([0-9a-f]{2})?$/i, key);
          assert.ok(bases.includes(value.slice(0, 7)), `${key}: ${value} is outside the palette`);
        }
      }
      assert.equal(colors["editorCursor.foreground"], palette.purple);
      assert.equal(colors["inputValidation.errorBackground"], palette.bgRed);
      assert.equal(colors["inputValidation.infoBackground"], palette.bgBlue);
      assert.equal(colors["inputValidation.warningBackground"], palette.bgYellow);
      assert.equal(colors["terminal.selectionBackground"], colors["editor.selectionBackground"]);
      assert.equal(colors["editorIndentGuide.background1"], colors["editorIndentGuide.background"]);
      assert.equal(colors["surface.background"], colors["sideBar.background"]);
      assert.equal(colors["surface.border"], options.highContrast ? palette.bg5 : palette.bg4);
      assert.equal(colors["agentsChatInput.foreground"], palette.fg);
      assert.equal(colors["editor.background"], palette.bg);
      assert.equal(colors["sideBar.background"], palette.bg1);
      assert.equal(colors["sideBar.foreground"], palette.fg);
      assert.equal(colors["panel.background"], palette.bg1);
      assert.equal(colors["terminal.background"], palette.bg1);
      assert.equal(colors["editorGroupHeader.tabsBackground"], palette.bg0);
      assert.equal(colors["modernUI.shellBackground"], palette.bg0);
      assert.equal(colors["modernEditorTab.activeBackground"], type === "dark" ? palette.bg4 : palette.bg);
      assert.equal(colors["modernEditorTab.activeHoverBackground"], type === "dark" ? palette.bg5 : palette.bg);
    }
  });
}
