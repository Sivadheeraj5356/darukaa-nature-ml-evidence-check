import test from "node:test";
import assert from "node:assert/strict";
import { checkNatureEvidence } from "../src/evidence-check.js";

const readyWorkflow = {
  environmentalQuestion: "Identify likely native tree canopy loss inside a defined project boundary before field verification.",
  geospatialSource: "Public Sentinel-2 imagery and consented field photos collected by the project team.",
  modelOutput: "GeoJSON polygons with canopy-change score, confidence, image date, and source identifier.",
  groundTruthSample: "Field ecologists verify at least 30 sampled polygons across high, medium, and low confidence bands.",
  uncertaintyRule: "Hold outputs below 0.70 confidence for expert review before they enter a report.",
  impactMetric: "Measure verified canopy-change hectares and target at least 85% precision on reviewed polygons.",
  reviewOwner: "Darukaa ecology reviewer and engineering owner"
};

test("accepts a complete nature ML evidence workflow", () => {
  const report = checkNatureEvidence(readyWorkflow);
  assert.equal(report.ready, true);
  assert.equal(report.score, "8/8");
});

test("rejects a missing environmental question", () => {
  const report = checkNatureEvidence({ ...readyWorkflow, environmentalQuestion: "" });
  assert.equal(report.checks.find((check) => check.id === "environmentalQuestion").passed, false);
});

test("rejects a missing geospatial source", () => {
  const report = checkNatureEvidence({ ...readyWorkflow, geospatialSource: "" });
  assert.equal(report.checks.find((check) => check.id === "geospatialSource").passed, false);
});

test("requires a numeric validation or impact target", () => {
  const report = checkNatureEvidence({
    ...readyWorkflow,
    groundTruthSample: "expert review sample",
    impactMetric: "high precision"
  });
  assert.equal(report.checks.find((check) => check.id === "measurable-impact").passed, false);
});

test("requires an uncertainty rule", () => {
  const report = checkNatureEvidence({ ...readyWorkflow, uncertaintyRule: "TBD" });
  assert.equal(report.checks.find((check) => check.id === "uncertaintyRule").passed, false);
});

test("requires a named review owner", () => {
  const report = checkNatureEvidence({ ...readyWorkflow, reviewOwner: "team" });
  assert.equal(report.checks.find((check) => check.id === "reviewOwner").passed, false);
});
