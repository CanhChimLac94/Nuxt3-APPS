import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import * as AllModules from '@/modules'

const importModules = [];
for (let moduleName in AllModules) {
  importModules.push(AllModules[moduleName]);
}

@Module({
  imports: [
    ...importModules
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
