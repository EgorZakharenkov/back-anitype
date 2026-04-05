import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import {IsEmail, IsNotEmpty, MinLength} from "class-validator";

export class UpdateUserDto extends PartialType(CreateUserDto) {
    @IsNotEmpty()
    @IsEmail()
    email: string;
    @IsNotEmpty()
    @MinLength(2)
    name: string;
    @IsNotEmpty()
    @MinLength(2)
    password: string;
    avatar?: string;
}
