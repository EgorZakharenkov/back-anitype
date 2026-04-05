import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterGuard } from './guards/register.guard';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { UserService } from '../user/user.service';
import { AuthGuard } from './guards/auth.guard';
import { LoginGuard } from './guards/login.guard';
import { LoginUserDto } from '../user/dto/login-user-dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @UseGuards(RegisterGuard)
  @Post('register')
  async register(@Res() res, @Body() createUserDto: CreateUserDto) {
    try {
      const user = await this.userService.create(createUserDto);
      const accessToken = await this.authService.generateAccessToken(user);
      const refreshToken = await this.authService.generateRefreshToken(user);

      res.json({
        accessToken,
        refreshToken,
        user,
      });
    } catch (error) {
      res.json({
        success: false,
        message: error.message,
      });
    }
  }

  @UseGuards(LoginGuard)
  @Post('login')
  async login(@Res() res, @Body() { email }: LoginUserDto) {
    try {
      const user = await this.userService.findByEmail(email);
      const accessToken = await this.authService.generateAccessToken(user);
      const refreshToken = await this.authService.generateRefreshToken(user);
      res.json({
        accessToken,
        refreshToken,
        user,
      });
    } catch (error) {
      res.json({
        success: false,
        message: error.message,
      });
    }
  }

  @UseGuards(AuthGuard)
  @Get('user')
  async getUser(@Req() req, @Res() res) {
    return res.json(req.user);
  }
}
