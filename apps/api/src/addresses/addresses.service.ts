import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class AddressesService {
  constructor(private prisma: PrismaService) {}

  getAll(userId: string) {
    return this.prisma.address.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }
    });
  }

  create(userId: string, data: any) {
    return this.prisma.address.create({
      data: {
        userId,
        ...data
      }
    });
  }
}
