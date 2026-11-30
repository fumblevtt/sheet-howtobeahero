import "./sheet.css";
import { defineSheetModule } from "@fumblevtt/sdk";

import { HeroChatRoll } from "./ChatRoll";
import { createData, getName, parse } from "./schema";
import { HeroSheet } from "./sheet/Sheet";

export default defineSheetModule({
  parse,
  createData,
  getName,
  Sheet: HeroSheet,
  ChatRoll: HeroChatRoll,
});
