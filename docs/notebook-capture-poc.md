# Add a Traces Drilldown Breakdown chart to a notebook

Open **Add to notebook** from a supported Breakdown grid or row tile. The action requires Grafana's `grafana/add-to-notebook-form/v1` extension and either `notebooks:create` or `notebooks:write`. The shared picker handles notebook selection, available destinations and saving.

The capture includes the selected tile's TraceQL predicate, filters and aggregation, the Tempo datasource UID and query step, visualization settings, and the source time range and timezone. The snapshot is detached from subsequent tile or filter changes. The saved chart re-executes the query. The picker controls whether the cell follows the notebook's range or locks to the source range.

Capture is available for tile predicates whose values can be represented faithfully, including known status/kind intrinsics, explicit durations, and quoted strings. If the frame only provides an ambiguous display label, existing Explore, dashboard, and alert actions remain available. Aggregate views and custom panels are outside this integration. The snapshot omits trace payloads, annotations and scene-specific exemplar navigation.

## Verification

Run `pnpm test:ci`, `pnpm typecheck`, `pnpm lint`, `pnpm i18n-extract-check` and `pnpm build` with the repository-pinned tools.

For a host smoke test, enable Notebooks, select a Tempo datasource and open Breakdown with a group-by attribute. Add one tile to a new notebook and an existing writable notebook. Check the saved query against the selected tile, including its group-by predicate, percentile or rate expression, step, and filters. Compare relative and absolute locked ranges. Verify that cancel leaves the notebook unchanged and that the action is hidden for ambiguous labels, unavailable extensions and users who can neither create nor write notebooks.
