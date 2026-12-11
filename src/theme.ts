import { Configuration } from "./interface";
import { getPalette } from "./palette";
import { getSemantic } from "./semantic";
import { getSyntax } from "./syntax";
import { getWorkbench } from "./workbench";
import { getChrome } from "./workbench/chrome";
import { getModernColors } from "./workbench/modern";

export const variants = ["dark", "light", "original"] as const;

const names = {
  dark: "everMan Dark",
  light: "everMan Light",
  original: "EverMan Original",
};

export function renderTheme(configuration: Configuration, variant: (typeof variants)[number]) {
  const type = variant === "light" ? "light" : "dark";
  const palette = getPalette(variant);
  const colors = {
    ...getWorkbench(configuration, type, palette),
    ...getChrome(palette),
  };
  return JSON.stringify({
    name: names[variant],
    type,
    semanticHighlighting: true,
    semanticTokenColors: getSemantic(palette),
    colors: { ...getModernColors(colors, palette, configuration.highContrast, type === "dark"), ...colors },
    tokenColors: getSyntax(configuration, palette),
  }, null, 2) + "\n";
}
