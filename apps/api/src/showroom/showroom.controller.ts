import { Controller, Get } from "@nestjs/common";
import { ShowroomService } from "./showroom.service";

@Controller("showroom")
export class ShowroomController {
  constructor(private readonly showroomService: ShowroomService) {}

  @Get()
  getProducts() {
    return this.showroomService.getShowroomProducts();
  }
}
