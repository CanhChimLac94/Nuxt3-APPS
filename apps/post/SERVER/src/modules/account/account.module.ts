import { MiddlewareConsumer, Module, NestModule, RequestMethod } from "@nestjs/common";
import { MongodbDatabaseModule } from "@/modules/database/mongodb.module";
import { LoggerMiddleware } from "@/middleware/logger.middleware";
import { LoadModules } from '@/helper'

const defineModuleFilter = (source: string, filter: string, moduleName: string = null) => ({ s: source, f: filter, m: moduleName })

const [
  allProvides,
  allServices,
  allControllers
] = [
  defineModuleFilter(`connectors`, '.connector.js', 'Provides'),
  defineModuleFilter(`services`, '.service.js'),
  defineModuleFilter(`controllers`, '.controller.js'),
].map(({ s, f, m }) => LoadModules(`${__dirname}/${s}`, file => file.endsWith(f), m).flat())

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
export class UserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .exclude(
        { path: '/account/login', method: RequestMethod.POST },
        { path: '/account/refresh', method: RequestMethod.POST },
        { path: '/user', method: RequestMethod.GET },
        { path: '/user/default', method: RequestMethod.GET },
      )
      .forRoutes(
        ...allControllers,
      );
  }
}
