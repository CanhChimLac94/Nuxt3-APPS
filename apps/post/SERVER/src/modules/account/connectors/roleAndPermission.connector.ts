import { Document } from 'mongoose';
import { CreateMongoProvide, Types, description } from '@/common/providers/mongodb.provide';

const commonRolePermission = {
  name: Types.string,
  value: Types.string,
  description,
}

const RoleStructure = commonRolePermission;

class RoleAndPermissionDto {
  readonly name: string;
  readonly value: string;
  readonly description: string;
}

export class CreateRoleDto extends RoleAndPermissionDto { }
export interface Role extends Document, CreateRoleDto { }
export const RoleProvider = CreateMongoProvide('tbRole', RoleStructure);

// create permission 
export const PermissionStructure = commonRolePermission;
export class CreatePermissionDto extends RoleAndPermissionDto { }
export interface Permisson extends Document, CreatePermissionDto { }
export const PermissionProvider = CreateMongoProvide('tbPermission', PermissionStructure);

// create role_permission_connector
export class RolePermissionDto {
  readonly roleId: String;
  readonly permissionId: String;
  readonly enable: Boolean;
  readonly description: String;
}
export interface RolePermission extends Document, RoleAndPermissionDto { }
export const RolePermissionProvider = CreateMongoProvide('tbRolePermission', {
  permissionId: Types.string,
  roleId: Types.string,
  enable: Types.boolean(),
  description: Types.string,
});

export const Provides = [
  RoleProvider,
  PermissionProvider,
  RolePermissionProvider
];
