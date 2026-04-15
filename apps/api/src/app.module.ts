import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { ProductsModule } from "./products/products.module";
import { CartModule } from "./cart/cart.module";
import { OrdersModule } from "./orders/orders.module";
import { PaymentsModule } from "./payments/payments.module";
import { EmailModule } from "./email/email.module";
import { AddressesModule } from "./addresses/addresses.module";
import { WishlistModule } from "./wishlist/wishlist.module";
import { AdminModule } from "./admin/admin.module";
import { ShowroomModule } from "./showroom/showroom.module";
import { ReviewsModule } from "./reviews/reviews.module";
import { CouponsModule } from "./coupons/coupons.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ['.env.local', '.env'] }),
    PrismaModule,
    AuthModule,
    UsersModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    PaymentsModule,
    EmailModule,
    AddressesModule,
    WishlistModule,
    AdminModule,
    ShowroomModule,
    ReviewsModule,
    CouponsModule
  ]
})
export class AppModule {}
