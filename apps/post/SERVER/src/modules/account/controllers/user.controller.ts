import { Body, Controller, Get, Post } from "@nestjs/common";
import { MongodbController } from "@/common/controllers/mongodb.controller";
import { UserService } from "../services/user.service";
import { User, CreateUserDto } from "../connectors/user.connector";

@Controller('user')
export class UserController extends MongodbController {

  constructor(private userService: UserService) {
    super(userService);
  }

  @Get('/default')
  async createDefault() {
    return this.userService.setDefault();
  }

  @Get('/truncate')
  async truncate() {
    return this.userService.removeAll();
  }

}
