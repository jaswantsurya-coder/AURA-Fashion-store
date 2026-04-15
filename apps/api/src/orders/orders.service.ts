import { Injectable, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { EmailService } from "../email/email.service";

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private emailService: EmailService
  ) {}

  async createOrderFromCart(userId: string, cartId: string, addressId?: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        items: {
          include: {
            product: {
              include: { inventory: true }
            }
          }
        }
      }
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException("Cart is empty");
    }

    for (const item of cart.items) {
      if (!item.product.inventory || item.product.inventory.quantity < item.quantity) {
        throw new BadRequestException(`Insufficient inventory for ${item.product.title}`);
      }
    }

    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const tax = Number((subtotal * 0.1).toFixed(2));
    const shipping = subtotal > 100 ? 0 : 9.99;
    const total = subtotal + tax + shipping;

    const order = await this.prisma.order.create({
      data: {
        userId,
        subtotal,
        tax,
        shipping,
        total,
        status: "pending",
        paymentStatus: "unpaid",
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price
          }))
        }
      },
      include: {
        items: {
          include: { product: true }
        }
      }
    });

    for (const item of cart.items) {
      await this.prisma.inventory.update({
        where: { productId: item.productId },
        data: {
          quantity: {
            decrement: item.quantity
          }
        }
      });
    }

    const user = await this.prisma.user.findUnique({ where: { id: userId } });

    if (user) {
      await this.emailService.sendOrderConfirmation(
        user.email,
        user.name,
        order.id,
        total
      );
    }

    await this.prisma.cartItem.deleteMany({
      where: { cartId }
    });

    return order;
  }

  async getMyOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: {
              include: { images: true }
            }
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });
  }
}
