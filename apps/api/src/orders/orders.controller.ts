import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CurrentUser } from "../common/decorators/current-user.decorator";

@Controller("orders")
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(
    @CurrentUser() user: { sub: string },
    @Body() body: { cartId: string; addressId?: string }
  ) {
    return this.ordersService.createOrderFromCart(user.sub, body.cartId, body.addressId);
  }

  @Get("me")
  getMine(@CurrentUser() user: { sub: string }) {
    return this.ordersService.getMyOrders(user.sub);
  }
}
