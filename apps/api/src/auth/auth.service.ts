import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  issueAccessToken(accountId: string): Promise<string> {
    return this.jwtService.signAsync({ sub: accountId });
  }
}
