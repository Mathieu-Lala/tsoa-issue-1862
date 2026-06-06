import type { JSONSchema7 } from "json-schema";
import { Controller, Get, Route, Tags } from "tsoa";

@Route("schema")
@Tags("Schema")
export class SchemaController extends Controller {
  @Get()
  public getSchema(): JSONSchema7 {
    return {
      $schema: "http://json-schema.org/draft-07/schema#",
      title: "BasicMessage",
      type: "object",
      properties: {
        message: {
          type: "string",
          description: "A simple message field",
        },
      },
      required: ["message"],
      additionalProperties: false,
    };
  }
}
