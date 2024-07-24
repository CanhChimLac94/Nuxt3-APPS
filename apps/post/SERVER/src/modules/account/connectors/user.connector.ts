import { Document } from 'mongoose';
import { CreateMongoProvide, Types } from '@/common/providers/mongodb.provide';

const UserStructure = {
  userName: Types.string,
  fullName: Types.string,
  email: Types.string,
  password: Types.string,
  active: Types.boolean(),
  codeAuthentication: Types.string,
  info: Types.object,
}

export class CreateUserDto {
  readonly userName: string;
  readonly fullName: string;
  readonly email: string;
  readonly password: string;
  readonly active: boolean;
  readonly codeAuthentication: string;
  readonly info: object;
}

export interface User extends Document, CreateUserDto { }
export const UserProvider = CreateMongoProvide('tbUser', UserStructure);
export const Provides = [UserProvider];
