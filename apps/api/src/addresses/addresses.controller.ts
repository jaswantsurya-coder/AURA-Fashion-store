import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { AddressesService } from "./addresses.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CurrentUser } from "../common/decorators/current-user.decorator";

@Controller("addresses")
@UseGuards(JwtAuthGuard)
export class AddressesController {
  constructor(private readonly addressesService: AddressesService) {}

  @Get()
  getAll(@CurrentUser() user: { sub: string }) {
    return this.addressesService.getAll(user.sub);
  }

  @Post()
  create(@CurrentUser() user: { sub: string }, @Body() body: any) {
    return this.addressesService.create(user.sub, body);
  }
}
