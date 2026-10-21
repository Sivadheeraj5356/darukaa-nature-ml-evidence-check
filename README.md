# Darukaa Nature ML Evidence Check

A dependency-free Node.js checker for nature and climate AI workflows.

Darukaa.Earth works across geospatial analytics, remote sensing, biodiversity monitoring, and environmental reporting. This project makes the evidence path explicit before model output is used: state the environmental question, source data, output schema, field validation sample, uncertainty rule, impact metric, and review owner.

## Run

```bash
npm test
npm run check
```

The biodiversity example is synthetic and contains no project, client, or location data.

## Output

The CLI prints `PASS` or `FAIL` for each evidence requirement. A failed item identifies the missing validation step; it does not invent environmental results.
