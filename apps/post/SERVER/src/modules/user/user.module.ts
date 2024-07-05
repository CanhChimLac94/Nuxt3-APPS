import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { UserSchema } from '@/modules/user/user.schema';

@Module({
  imports: [
    UserSchema,
  ],
  controllers: [UserController],
  providers: [UserService]
})
export class UserModule { }
