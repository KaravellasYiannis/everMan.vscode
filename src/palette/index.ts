/*---------------------------------------------------------------------------------------------
 *  Homepage:   https://github.com/sainnhe/everforest-vscode
 *  Copyright:  2020 Sainnhe Park <i@sainnhe.dev>
 *  License:    MIT
 *--------------------------------------------------------------------------------------------*/

import { Palette } from "../interface";
import darkBackground from "./dark/background";
import darkForeground from "./dark/foreground";
import original from "./dark/original";
import lightBackground from "./light/background";
import lightForeground from "./light/foreground";

export function getPalette(variant: string): Palette {
  if (variant === "original") return { ...original };
  return variant === "dark"
    ? { ...darkBackground, ...darkForeground }
    : { ...lightBackground, ...lightForeground };
}

// vim: fdm=marker fmr={{{,}}}:
