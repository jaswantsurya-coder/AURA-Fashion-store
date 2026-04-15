import {
  Body,
  Controller,
  Headers,
  Post,
  Req,
  UseGuards
} from "@nestjs/common";
import { StripeService } from "./stripe.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { OrdersService } from "../orders/orders.service";

@Controller("payments")
export class PaymentsController {
  constructor(
    private readonly stripeService: StripeService,
    private readonly ordersService: OrdersService
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post("checkout-session")
  createCheckoutSession(
    @CurrentUser() user: { sub: string },
    @Body() body: { cartId: string }
  ) {
    return this.stripeService.createCheckoutSession(body.cartId, user.sub);
  }

  @Post("webhook")
  async webhook(
    @Req() req: any,
    @Headers("stripe-signature") signature: string
  ) {
    const event = await this.stripeService.verifyWebhook(
      signature,
      req.rawBody
    );

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as any;
      const cartId = session.metadata?.cartId;
      const userId = session.metadata?.userId;

      if (cartId && userId) {
        await this.ordersService.createOrderFromCart(userId, cartId);
      }
    }

    return { received: true };
  }
}
