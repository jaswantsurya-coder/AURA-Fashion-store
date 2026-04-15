import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getOrCreateCart(cartId?: string, userId?: string) {
    if (userId) {
      let userCart = await this.prisma.cart.findFirst({
        where: { userId },
        include: {
          items: {
            include: {
              product: { include: { images: true, inventory: true } }
            }
          }
        }
      });

      if (!userCart) {
        userCart = await this.prisma.cart.create({
          data: { userId },
          include: {
            items: {
              include: {
                product: { include: { images: true, inventory: true } }
              }
            }
          }
        });
      }

      return userCart;
    }

    if (cartId) {
      const cart = await this.prisma.cart.findUnique({
        where: { id: cartId },
        include: {
          items: {
            include: {
              product: { include: { images: true, inventory: true } }
            }
          }
        }
      });

      if (cart) return cart;
    }

    return this.prisma.cart.create({
      data: {},
      include: {
        items: {
          include: {
            product: { include: { images: true, inventory: true } }
          }
        }
      }
    });
  }

  async getCart(cartId?: string, userId?: string) {
    return this.getOrCreateCart(cartId, userId);
  }

  async addItem(input: {
    cartId?: string;
    userId?: string;
    productId: string;
    quantity: number;
  }) {
    const cart = await this.getOrCreateCart(input.cartId, input.userId);

    const existing = await this.prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId: input.productId
      }
    });

    if (existing) {
      await this.prisma.cartItem.update({
        where: { id: existing.id },
        data: {
          quantity: existing.quantity + input.quantity
        }
      });
    } else {
      await this.prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId: input.productId,
          quantity: input.quantity
        }
      });
    }

    return this.getOrCreateCart(cart.id, input.userId);
  }

  async updateItem(cartItemId: string, quantity: number) {
    if (quantity <= 0) {
      await this.prisma.cartItem.delete({
        where: { id: cartItemId }
      });
      return { success: true };
    }

    return this.prisma.cartItem.update({
      where: { id: cartItemId },
      data: { quantity }
    });
  }

  async removeItem(cartItemId: string) {
    await this.prisma.cartItem.delete({
      where: { id: cartItemId }
    });
    return { success: true };
  }

  async mergeCarts(guestCartId: string, userId: string) {
    const guestCart = await this.prisma.cart.findUnique({
      where: { id: guestCartId },
      include: { items: true }
    });

    const userCart = await this.getOrCreateCart(undefined, userId);

    if (!guestCart) return userCart;

    for (const item of guestCart.items) {
      const existing = await this.prisma.cartItem.findFirst({
        where: {
          cartId: userCart.id,
          productId: item.productId
        }
      });

      if (existing) {
        await this.prisma.cartItem.update({
          where: { id: existing.id },
          data: { quantity: existing.quantity + item.quantity }
        });
      } else {
        await this.prisma.cartItem.create({
          data: {
            cartId: userCart.id,
            productId: item.productId,
            quantity: item.quantity
          }
        });
      }
    }

    await this.prisma.cartItem.deleteMany({
      where: { cartId: guestCart.id }
    });

    return this.getOrCreateCart(undefined, userId);
  }
}
