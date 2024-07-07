import { Body, Controller, Get, Post } from "@nestjs/common";
import { RoleService, PermissionService, RolePermissionService } from "../services/roleAndPermission.service";

@Controller('role')
export class RoleController {

  constructor(private roleService: RoleService) { }

  @Get()
  async index() {
    return this.roleService.findAll();
  }

}
