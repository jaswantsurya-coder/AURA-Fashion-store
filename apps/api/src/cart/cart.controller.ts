import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  UseGuards
} from "@nestjs/common";
import { CartService } from "./cart.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CurrentUser } from "../common/decorators/current-user.decorator";

@Controller("cart")
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(
    @Headers("x-cart-id") cartId?: string,
    @CurrentUser() user?: { sub: string }
  ) {
    const userId = user?.sub;
    return this.cartService.getCart(cartId, userId);
  }

  @Post("items")
  addItem(
    @Body() body: { cartId?: string; productId: string; quantity: number; userId?: string }
  ) {
    return this.cartService.addItem({
      cartId: body.cartId,
      userId: body.userId,
      productId: body.productId,
      quantity: body.quantity || 1
    });
  }

  @Patch("items/:cartItemId")
  updateItem(
    @Param("cartItemId") cartItemId: string,
    @Body() body: { quantity: number }
  ) {
    return this.cartService.updateItem(cartItemId, body.quantity);
  }

  @Delete("items/:cartItemId")
  removeItem(@Param("cartItemId") cartItemId: string) {
    return this.cartService.removeItem(cartItemId);
  }

  @UseGuards(JwtAuthGuard)
  @Post("merge")
  merge(
    @Body() body: { guestCartId: string },
    @CurrentUser() user: { sub: string }
  ) {
    return this.cartService.mergeCarts(body.guestCartId, user.sub);
  }
}
