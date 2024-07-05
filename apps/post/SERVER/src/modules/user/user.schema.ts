import { Prop, Schema, SchemaFactory, MongooseModule } from '@nestjs/mongoose';
import { HydratedDocument, Model } from 'mongoose';

// export type UserCatDocument = HydratedDocument<User>;

@Schema({ collection: 'tb_User' })
export class User {
  @Prop()
  userName: string;
  @Prop()
  fullName: number;
  @Prop()
  email: string;
  @Prop()
  password: string;
  @Prop()
  active: boolean;
  @Prop()
  codeAuthentication: string;
  // @Prop()
  // info: any;
}

export const UserSchema = MongooseModule.forFeature([
  { name: User.name, schema: SchemaFactory.createForClass(User) }
]);
