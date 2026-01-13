import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(email: string, password: string) {
    if (email !== 'admin@test.com' || password !== 'admin123') {
      throw new UnauthorizedException();
    }
    const payload = { userId: 1, role: 'OWNER', orgId: 100 };
    return { accessToken: this.jwtService.sign(payload) };
  }
}