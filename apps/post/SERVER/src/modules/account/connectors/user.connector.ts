import { CreateMongoProvide, Types, MongoDto } from '@/common/providers/mongodb.provide';

const UserStructure = {
  userName: Types.string,
  fullName: Types.string,
  email: Types.string,
  password: Types.string,
  active: Types.boolean(),
  codeAuthentication: Types.string,
  info: Types.object,
  roleId: Types.string,
}

export class CreateUserDto {
  readonly userName: string;
  readonly fullName: string;
  readonly email: string;
  readonly password: string;
  readonly active: boolean;
  readonly codeAuthentication: string;
  readonly roleId: string;
  readonly info: object;
}

export interface User extends MongoDto, CreateUserDto { }
export const UserProvider = CreateMongoProvide('tbUser', UserStructure);
export const Provides = [UserProvider];
