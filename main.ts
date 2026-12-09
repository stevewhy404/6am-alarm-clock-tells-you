// Entry for make.fun competition
// u-bryanphan-what-your-6-am-alarm-clock-wants-to-tell-d3fde96c
// "What Your 6 AM Alarm Clock Wants to Tell You"
// One sentence, max 160 characters, in English, in the voice of a 6 AM
// alarm clock that has just been snoozed for the fourth time.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You hit snooze four times and I'm still going off at 6 AM — I don't get paid enough for this, and I don't get paid at all.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
