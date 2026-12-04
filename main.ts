import { mkdirSync, writeFileSync } from "node:fs";

// One line: the day the world ends, and a funny reason that fits the day.
const line = "The world ends on Monday, 4 January 2027 — the first Monday of the year, when 8 billion people open their inboxes, read 'per my last email', and give up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
