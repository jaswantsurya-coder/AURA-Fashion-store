import { Module } from "@nestjs/common";
import { ShowroomService } from "./showroom.service";
import { ShowroomController } from "./showroom.controller";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  providers: [ShowroomService],
  controllers: [ShowroomController]
})
export class ShowroomModule {}
