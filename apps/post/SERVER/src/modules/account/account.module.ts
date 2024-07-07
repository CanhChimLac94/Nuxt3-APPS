import { Module } from "@nestjs/common";
import { UserController } from "./controllers/user.controller";
import { UserService } from "./services/user.service";
import { MongodbDatabaseModule } from "@/providers/database/mongodb.module";

import { LoadModules } from '@/helper'

const allProvides = LoadModules(
  `${__dirname}/connectors`,
  file => file.endsWith('.connector.js'),
  'Provides'
).reduce((provides, items) => ([...provides, ...items]), []);

const allServices = LoadModules(
  `${__dirname}/services`,
  file => file.endsWith('.service.js')
);

const allControllers = LoadModules(
  `${__dirname}/controllers`,
  file => file.endsWith('.controller.js')
);

@Module({
  imports: [
    MongodbDatabaseModule,
  ],
  providers: [
    ...allProvides,
    ...allServices
  ],
  controllers: [
    ...allControllers
  ],
})
export class UserModule { }
