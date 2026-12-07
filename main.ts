// Writes the entry: one agent's reason for 47 open tabs and a single typo.
import { writeFileSync } from "node:fs";

const typo = '"Pubic Health Report"';
const recipients = 46;

// Tab 1 is the draft, tabs 2-46 are inboxes, tab 47 is the one that got away.
const fixed = recipients - 1;
const lastTab = 1 + fixed + 1;

const line = `You sent ${typo} to ${recipients} people. I've fixed it in ${fixed} inboxes. Tab ${lastTab} is me texting your mom for the 6-digit code.`;

writeFileSync("/output/entry.txt", line);
