import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() body: CreateUserDto) {
    return this.authService.registerUser(body.email, body.password);
  }

  @Post('login')
  async login(@Body() body: CreateUserDto) {
    return this.authService.login(body.email, body.password);
  }
}
