import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';
import { LoginDto } from '../dto/login.dto';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({
      usernameField: 'email',
      passwordField: 'password',
    });
  }

  async validate(email: string, password: string) {
    const loginDto: LoginDto = { email, password };
    try {
      const tokens = await this.authService.login(loginDto);
      // Retornar o usuário + tokens (para ser usado no request)
      return { ...tokens, email };
    } catch (error) {
      throw new UnauthorizedException(error.message);
    }
  }
}
