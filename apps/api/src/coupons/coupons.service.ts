import { Injectable, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class CouponsService {
  constructor(private prisma: PrismaService) {}

  async validateCoupon(code: string, subtotal: number) {
    const coupon = await this.prisma.coupon.findUnique({
      where: { code }
    });

    if (!coupon || !coupon.isActive) {
      throw new BadRequestException("Invalid coupon");
    }

    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      throw new BadRequestException("Coupon expired");
    }

    if (coupon.minOrderValue && subtotal < coupon.minOrderValue) {
      throw new BadRequestException("Order value too low for coupon");
    }

    const discount =
      coupon.discountType === "percentage"
        ? subtotal * (coupon.discountValue / 100)
        : coupon.discountValue;

    return {
      valid: true,
      code: coupon.code,
      discount: Math.min(discount, subtotal)
    };
  }
}
