import { Module } from "@nestjs/common";
import { MongooseModule } from '@nestjs/mongoose';
import mongodbConfig from '@/config/database/mongodb.config';

@Module({
  imports: [MongooseModule.forRoot(`mongodb://${mongodbConfig.hot}/${mongodbConfig.database}`,
    {
      // connectionName: 'mongodb',
    })],
})
export class MongodbDatabaseProviderModule { }
