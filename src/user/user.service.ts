import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { hash } from 'argon2';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  public constructor(private readonly prismaService: PrismaService) {}

  public async findById(id: number) {
    const user = await this.prismaService.user.findUnique({
      where: {
        id,
      },
    });
    if (!user) {
      throw new NotFoundException(
        'Пользователь не найден, проверьте введенные данные.',
      );
    }
    return user;
  }
  public async findOne(email: string) {
    return this.prismaService.user.findUnique({ where: { email } });
  }
  public async findByEmail(email: string) {
    const user = await this.prismaService.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new NotFoundException('Пользователь с таким email не найден');
    }
    return user;
  }

  public async create({ email, avatar, password, name }: CreateUserDto) {
    return this.prismaService.user.create({
      data: {
        name,
        email,
        password: password ? await hash(password) : '',
        avatar,
        isAdmin: false,
      },
    });
  }

  public async update(
    userId: number,
    { email, avatar, password, name }: UpdateUserDto,
  ) {
    const user = await this.findById(userId);
    if (!user) {
      throw new NotFoundException('Пользователь не найден');
    }
    const updatedUser = await this.prismaService.user.update({
      where: {
        id: userId,
      },
      data: {
        name,
        email,
        avatar,
      },
    });
    return updatedUser;
  }
}
