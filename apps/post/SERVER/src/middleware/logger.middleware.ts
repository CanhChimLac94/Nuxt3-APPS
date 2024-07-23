import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { SECRET_PRIVATE_KEY } from "@/helper";
const jwt = require("jsonwebtoken");

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { authorization: authHeader } = req.headers || {};
    try {
      const token = authHeader.split(" ")[1];
      const decodedToken = jwt.verify(token, SECRET_PRIVATE_KEY);
      // console.log('middelware decodedToken: ', decodedToken);
      if (!decodedToken) {
        res.status(401)
        return { msg: "Not authenticated.", code: 401 };
      }
      req.body.user = decodedToken;
      req.body.userId = decodedToken.uid;
    } catch (err) {
      res.status(401)
      console.log('Error authentication: ', { error: err });
      return { msg: `Error authenticated: {message: ${err.message}}`, code: 401 };
    }
    next();
  }
}
