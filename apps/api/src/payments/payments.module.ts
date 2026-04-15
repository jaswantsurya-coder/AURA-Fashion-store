import { Module } from "@nestjs/common";
import { PaymentsService } from "./payments.service";
import { PaymentsController } from "./payments.controller";
import { StripeService } from "./stripe.service";
import { PrismaModule } from "../prisma/prisma.module";
import { OrdersModule } from "../orders/orders.module";

@Module({
  imports: [PrismaModule, OrdersModule],
  providers: [PaymentsService, StripeService],
  controllers: [PaymentsController],
  exports: [StripeService]
})
export class PaymentsModule {}
