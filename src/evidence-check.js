const REQUIRED_FIELDS = [
  ["environmentalQuestion", "The workflow states the climate or biodiversity question"],
  ["geospatialSource", "The workflow names the geospatial or sensing source"],
  ["modelOutput", "The workflow defines the model output schema"],
  ["groundTruthSample", "The workflow defines a field or expert validation sample"],
  ["uncertaintyRule", "The workflow defines when low-confidence output is held for review"],
  ["impactMetric", "The workflow defines a measurable conservation or reporting metric"],
  ["reviewOwner", "The workflow names the responsible reviewer"]
];

export function checkNatureEvidence(workflow) {
  const checks = REQUIRED_FIELDS.map(([field, label]) => ({
    id: field,
    label,
    passed: typeof workflow[field] === "string" && workflow[field].trim().length >= 10,
    fix: `Add a specific ${field} entry before using model output.`
  }));

  checks.push({
    id: "measurable-impact",
    label: "The impact metric or validation sample includes a numeric target",
    passed: /\d/.test(`${workflow.impactMetric || ""} ${workflow.groundTruthSample || ""}`),
    fix: "Add a numeric validation sample size or impact target."
  });

  const passed = checks.filter((check) => check.passed).length;
  return {
    ready: passed === checks.length,
    score: `${passed}/${checks.length}`,
    checks
  };
}
