import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import AllDatabaseConnector from '@/providers/database';
import AllModules from '@/modules'

@Module({
  imports: [
    // ...AllDatabaseConnector,
    ...AllModules
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
