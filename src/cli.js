#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { checkNatureEvidence } from "./evidence-check.js";

const [workflowPath] = process.argv.slice(2);
if (!workflowPath) {
  console.error("Usage: npm run check -- <nature-ml-workflow.json>");
  process.exit(1);
}

const workflow = JSON.parse(await readFile(workflowPath, "utf8"));
const report = checkNatureEvidence(workflow);
console.log(`Nature ML evidence readiness: ${report.score} (${report.ready ? "ready" : "needs work"})`);
for (const check of report.checks) {
  console.log(`${check.passed ? "PASS" : "FAIL"} ${check.id}: ${check.label}`);
  if (!check.passed) console.log(`  Next: ${check.fix}`);
}
