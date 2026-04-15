import { Body, Controller, Post } from "@nestjs/common";
import { CouponsService } from "./coupons.service";

@Controller("coupons")
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}

  @Post("validate")
  validate(@Body() body: { code: string; subtotal: number }) {
    return this.couponsService.validateCoupon(body.code, body.subtotal);
  }
}
