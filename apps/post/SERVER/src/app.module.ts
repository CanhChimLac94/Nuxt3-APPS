import { Module } from '@nestjs/common';
import AllModules from '@/modules';

@Module({
  imports: [
    ...AllModules,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
