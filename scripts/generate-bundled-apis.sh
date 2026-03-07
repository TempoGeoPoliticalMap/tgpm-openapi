#!/usr/bin/env sh
set -eu

npx @redocly/cli bundle openapi.yaml --output openapi.bundled.yaml
