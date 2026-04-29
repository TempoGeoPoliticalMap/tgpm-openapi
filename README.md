# TempoGeoPolitical Map OpenAPI

This repo described the OpenAPI for the `TempoGeoPolitical Map` Project.

## Git hooks

Enable the repository pre-commit hook once per clone:

```sh
git config core.hooksPath .githooks
```

Install development tools once per clone so pre-commit checks can run:

```sh
npm install
```

The pre-commit hook runs `./scripts/generate-bundled-apis.sh` and then:

- OpenAPI bundle generation (`@redocly/cli bundle openapi.yaml --output openapi.bundled.yaml`)
- Auto-format all YAML and Markdown files (`prettier --write`)
- YAML/Markdown format check (`prettier --check`)
- OpenAPI lint (`spectral lint`)
- OpenAPI validation (`node scripts/validate-openapi.mjs`)

To regenerate the bundle manually:

```sh
./scripts/generate-bundled-apis.sh
```

## Specification conventions

- V2 filter enums use canonical `UPPER_SNAKE_CASE` values.
- Date-time values use UTC ISO 8601 format with trailing `Z`.
- Country codes use ISO 3166-1 alpha-3 uppercase format.
- Runtime-discoverable filter values are available via:
  - `/v2/metadata/event-types`
  - `/v2/metadata/regions`
  - `/v2/metadata/country-codes`
