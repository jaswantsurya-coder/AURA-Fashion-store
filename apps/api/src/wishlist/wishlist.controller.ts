import { Body, Controller, Delete, Get, Post, UseGuards } from "@nestjs/common";
import { WishlistService } from "./wishlist.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CurrentUser } from "../common/decorators/current-user.decorator";

@Controller("wishlist")
@UseGuards(JwtAuthGuard)
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  getWishlist(@CurrentUser() user: { sub: string }) {
    return this.wishlistService.getWishlist(user.sub);
  }

  @Post()
  add(@CurrentUser() user: { sub: string }, @Body() body: { productId: string }) {
    return this.wishlistService.add(user.sub, body.productId);
  }

  @Delete()
  remove(@CurrentUser() user: { sub: string }, @Body() body: { productId: string }) {
    return this.wishlistService.remove(user.sub, body.productId);
  }
}
