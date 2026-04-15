import { Injectable } from "@nestjs/common";
import Stripe from "stripe";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class StripeService {
  stripe: Stripe;

  constructor(private prisma: PrismaService) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
      apiVersion: "2024-06-20" as any
    });
  }

  async createCheckoutSession(cartId: string, userId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty");
    }

    const session = await this.stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: cart.items.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.product.title
          },
          unit_amount: Math.round(item.product.price * 100)
        },
        quantity: item.quantity
      })),
      success_url: `${process.env.FRONTEND_URL}/checkout?success=1&cartId=${cartId}`,
      cancel_url: `${process.env.FRONTEND_URL}/checkout?canceled=1`,
      metadata: {
        cartId,
        userId
      }
    });

    return session;
  }

  async verifyWebhook(signature: string, payload: Buffer | string) {
    return this.stripe.webhooks.constructEvent(
      payload,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ""
    );
  }
}
