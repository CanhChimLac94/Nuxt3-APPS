import { Body, Controller, Get, Post } from "@nestjs/common";
import { RoleService, PermissionService, RolePermissionService } from "../services/roleAndPermission.service";
import { MongodbController } from "@/common/controllers/mongodb.controller";

@Controller('role')
export class RoleCtrl extends MongodbController {
  constructor(private roleService: RoleService) {
    super(roleService)
  }
}

@Controller('permission')
export class PermissionCtrl extends MongodbController {
  constructor(private permissionService: PermissionService) {
    super(permissionService);
  }
}

@Controller('role_permission')
export class RolePermissionCtrl extends MongodbController {
  constructor(private permissionService: PermissionService) {
    super(permissionService);
  }
}
