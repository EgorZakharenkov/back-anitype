import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { User } from '../user/entities/user.entity';
import { jwtConstants } from './constants';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
  ) {}

  public async validateUser(email: string) {
    const user = await this.userService.findOne(email);
    if (!user) {
      return null;
    }
    return user;
  }

  public async generateAccessToken(user: User) {
    return this.jwtService.sign(user);
  }
  public async generateRefreshToken(user: User) {
    return this.jwtService.sign(
      { id: user.id },
      { secret: jwtConstants.secret, expiresIn: '30d' },
    );
  }
  public async getUserByToken(token: string) {
    const decodedToken = this.jwtService.verify(token);
    if (!decodedToken) {
      return null;
    }
    const userId = decodedToken.sub;
    const user = await this.userService.findById(userId);
    if (!user) {
      return null;
    }
    const { password, ...userData } = user;
    return userData;
  }
}
