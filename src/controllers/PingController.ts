import { Controller, Get, Route, SuccessResponse, Tags } from "tsoa";

@Route("ping")
@Tags("Health")
export class PingController extends Controller {
  @Get()
  @SuccessResponse("200", "OK")
  public ping(): string {
    return "pong";
  }
}
