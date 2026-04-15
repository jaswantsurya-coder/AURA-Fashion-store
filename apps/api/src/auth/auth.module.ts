import { Module, Global } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthController } from "./auth.controller";
import { PrismaModule } from "../prisma/prisma.module";
import { JwtModule } from "@nestjs/jwt";
import { AppJwtService } from "./jwt.service";

@Global()
@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || "supersecret",
      signOptions: { expiresIn: "7d" }
    })
  ],
  providers: [AuthService, AppJwtService],
  controllers: [AuthController],
  exports: [AppJwtService, JwtModule]
})
export class AuthModule {}
