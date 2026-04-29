import SwaggerParser from "@apidevtools/swagger-parser";

try {
  await SwaggerParser.validate("openapi.bundled.yaml");
  console.log("OpenAPI validation passed.");
} catch (error) {
  console.error("OpenAPI validation failed.");
  console.error(error?.message ?? error);
  process.exit(1);
}
