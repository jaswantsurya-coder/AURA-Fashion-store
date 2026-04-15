import { Injectable } from "@nestjs/common";
import { JwtService as NestJwtService } from "@nestjs/jwt";

@Injectable()
export class AppJwtService {
  constructor(private jwt: NestJwtService) {}

  sign(payload: { sub: string; email: string; role: string }) {
    return this.jwt.sign(payload);
  }

  verify(token: string) {
    return this.jwt.verify(token);
  }
}
