import { Controller, Get, Route, Tags } from "tsoa";

@Route("ping")
@Tags("Health")
export class PingController extends Controller {
  @Get()
  public ping(): string {
    return "pong";
  }
}
