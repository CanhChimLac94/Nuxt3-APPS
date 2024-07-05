import { Module } from "@nestjs/common";
import { MongooseModule } from '@nestjs/mongoose';
import mongodbConfig from '@/config/database/mongodb.config';

const connectorString = `mongodb://${mongodbConfig.hot}/${mongodbConfig.database}`;

// console.log("connectorString: ", connectorString);

@Module({
  imports: [MongooseModule.forRoot(connectorString)],
})
export class MongodbDatabaseProviderModule { }
