import { Body, Controller, Get, Post } from "@nestjs/common";
import { UserService } from "../services/user.service";
import { User } from "../connectors/user.connector";
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const SECRET_PRIVATE_KEY = 'post-app-nestjs'

function getTokens(email: String, uid: any) {
  const token = jwt.sign({ email, uid }, SECRET_PRIVATE_KEY, {
    expiresIn: "60m",
  });
  const refreshToken = jwt.sign({ email, uid }, SECRET_PRIVATE_KEY, {
    expiresIn: "160m", // "6s"
  });
  return {
    token, refreshToken
  }
}

@Controller(`account`)
export class AccountCtrl {
  constructor(
    private readonly userService: UserService,
  ) { }

  @Post('/login')
  async login(@Body() body: any) {
    const user: User = await this.userService.getUserByName(body.userName);
    if (user) {
      if (bcrypt.compareSync(body.password, user.password)) {
        const tokens = getTokens(user.userName, user._id);
        return tokens;
      }
    }
    return { msg: 'login fail', code: 401 };
  }

  @Post(`/refresh`)
  async refresh(@Body() refreshToken: String) {
    let decodedToken = jwt.verify(refreshToken, SECRET_PRIVATE_KEY);
    const tokens = getTokens(decodedToken.email, decodedToken.uid);
    return tokens;
  }

}
