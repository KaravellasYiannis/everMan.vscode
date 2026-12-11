/*---------------------------------------------------------------------------------------------
 *  Homepage:   https://github.com/sainnhe/everforest-vscode
 *  Copyright:  2020 Sainnhe Park <i@sainnhe.dev>
 *  License:    MIT
 *--------------------------------------------------------------------------------------------*/

import { Configuration, Palette } from "../interface";
import { getDefaultSyntax } from "./default";
import { getItalicSyntax } from "./italic";

export function getSyntax(configuration: Configuration, palette: Palette) {
  let syntax: any;
  if (configuration.italicKeywords === true) {
    syntax = getItalicSyntax(palette, configuration.italicComments);
  } else {
    syntax = getDefaultSyntax(palette, configuration.italicComments);
  }
  return syntax;
}

// vim: fdm=marker fmr={{{,}}}:
