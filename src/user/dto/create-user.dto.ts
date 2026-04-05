import {IsEmail, IsNotEmpty, MinLength} from "class-validator";

export class CreateUserDto {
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
