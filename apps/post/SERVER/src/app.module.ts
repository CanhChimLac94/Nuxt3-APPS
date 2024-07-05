import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import All_DB_Connector from '@/providers/database';
import AllModules from '@/modules'

@Module({
  imports: [
    ...All_DB_Connector,
    ...AllModules
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
