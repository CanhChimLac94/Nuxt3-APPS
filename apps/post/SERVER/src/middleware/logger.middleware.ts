import { Injectable, NestMiddleware, HttpStatus } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { SECRET_PRIVATE_KEY } from "@/helper";
import { Permisson } from '@/modules/account/connectors/roleAndPermission.connector';
import { PermissionService } from '@/modules/account/services/roleAndPermission.service';
const jwt = require("jsonwebtoken");

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(
    private readonly permissionService: PermissionService,
  ) { }

  async use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers?.authorization || null;
    try {
      const token = authHeader.split(" ")[1];
      const accountLogined = jwt.verify(token, SECRET_PRIVATE_KEY);
      if (!accountLogined) {
        throw new Error('Not authenticated');
      }
      const { uid, roleId } = accountLogined;
      const permissions: Permisson[] = await this.permissionService.getPermissionByRole(roleId);
      req.body = {
        ...(req.body || {}),
        ...accountLogined,
        permissions
      };
    } catch (err) {
      res.status(HttpStatus.FORBIDDEN)
      return { msg: `Error authenticated: {message: ${err.message}}`, code: HttpStatus.FORBIDDEN };
    }
    next();
  }
}
