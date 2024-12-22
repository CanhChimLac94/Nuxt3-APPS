import * as mongoose from 'mongoose';
import { Module } from "@nestjs/common";
// import { MongooseModule } from '@nestjs/mongoose';

import { connectString as mongodbConnector } from '@/config/database/mongodb.config';

console.log("------------------mongodbConnector------------------: ", mongodbConnector);

const databaseProviders = [
  {
    provide: 'MONGODB_CONNECTION',
    useFactory: (): Promise<typeof mongoose> =>
      mongoose.connect(mongodbConnector)
  },
];

@Module({
  // imports: [
  //   MongooseModule.forRoot(mongodbConnector, {
  //     // connectionName: 'mongodb',
  //   }),
  // ],
  providers: [...databaseProviders],
  exports: [...databaseProviders],
})
export class MongodbDatabaseModule { }

