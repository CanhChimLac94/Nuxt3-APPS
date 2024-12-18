import { Body, Controller, Get, Post, Headers, Res, HttpStatus } from "@nestjs/common";
import { UserService } from "../services/user.service";
import { User } from "../connectors/user.connector";
import { Response } from "express";
import { SECRET_PRIVATE_KEY } from "@/helper";
// import { RoleService, PermissionService } from "../services/roleAndPermission.service";
// import { Permisson } from "../connectors/roleAndPermission.connector";

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

function getTokens(account: any) {
  const token = jwt.sign(account, SECRET_PRIVATE_KEY, {
    expiresIn: "30m",
  });
  const refreshToken = jwt.sign(account, SECRET_PRIVATE_KEY, {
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
    // private readonly roleService: RoleService,
    // private readonly permissionService: PermissionService,
  ) { }

  @Post('/login')
  async login(@Body() body: any, @Res({ passthrough: true }) res: Response) {
    const user: User = await this.userService.getUserByName(body.account);
    if (user) {
      if (bcrypt.compareSync(body.password, user.password)) {
        const tokens = getTokens({ uid: user._id, roleId: user.roleId });
        return {
          ...tokens,

        };
      }
    }
    res.status(HttpStatus.UNAUTHORIZED);
    return { msg: 'login fail', code: HttpStatus.UNAUTHORIZED };
  }

  @Post(`/refresh`)
  async refreshToken(@Body() body: any, @Res({ passthrough: true }) res: Response) {
    try {
      const decodedToken = jwt.verify(body?.refreshToken, SECRET_PRIVATE_KEY);
      if (!decodedToken) {
        throw Error('refresh token expired')
      }
      const { uid, roleId } = decodedToken;
      return getTokens({ uid, roleId });
    } catch (error) {
      res.status(HttpStatus.UNAUTHORIZED);
      return res.send(error);
    }
  }

  @Post(`/user`)
  async user(@Body() body: any, @Headers() headers, @Res({ passthrough: true }) res: Response) {
    const { uid, roleId, permissions, exp, iat } = body;
    const user = await this.userService.getById(uid);
    const { email, fullName, info } = user;
    return {
      uid,
      roleId,
      permissions,
      email, fullName, info,
      exp, iat,
    };
  }

}
