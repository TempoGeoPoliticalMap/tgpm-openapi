# Agent Context

## OpenAPI versioning and structure

- `openapi.yaml` exposes `/v2/events` and the `/v2/metadata/*` endpoints.
- Component names are version-prefixed (`V1...`, `V2...`) to avoid cross-version ambiguity.
- V2 metadata endpoints are defined in `api/v2/metadata.yaml` and schemas in `schema/v2/metadata.yaml`.

## Enum and filter conventions (V2)

- Canonical enum-like values use `UPPER_SNAKE_CASE`.
- Enums are forward-compatible: use `x-extensible-enum` + validation patterns where applicable.
- `types` filter accepts an array of `EventType` values via `EventTypeListQueryParameter`.
- `regions` filter accepts canonical region codes; `countries` filter accepts ISO 3166-1 alpha-3 codes.

## Date/time and code formats

- Date-time values use UTC ISO 8601 with trailing `Z`.
- Country codes use ISO 3166-1 alpha-3 uppercase format (`^[A-Z]{3}$`).
- Wikidata IDs use the `Q<number>` format.

## Metadata endpoints (V2)

- `/v2/metadata/event-types`
- `/v2/metadata/regions`
- `/v2/metadata/country-codes`
- Country-codes metadata supports `page`, `pageSize`, and `q` query parameters.
- Metadata endpoints include standard error responses (`400`, `401`, `403`, `404`, `406`, `429`, `500`).

## Workflow

- Pre-commit hook runs:
  - `./scripts/generate-bundled-apis.sh` (uses `@redocly/cli bundle`)
  - `npx prettier --write` on all YAML and Markdown files
  - `npm run -s format:check`
  - `npm run -s lint:openapi`
  - `npm run -s validate:openapi`
- Enable once per clone with:
  - `git config core.hooksPath .githooks`
- Install Node-based tooling once per clone:
  - `npm install`
