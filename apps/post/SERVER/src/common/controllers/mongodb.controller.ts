import { Body, Controller, Get, Post } from "@nestjs/common";
import { MongoService } from "@/common/sercives/mongodb.service";
import { MongoDto } from "@/common/providers/mongodb.provide";

export class MongodbController {
  service: MongoService;

  constructor(_service: MongoService) {
    this.service = _service;
  }

  @Get()
  async index(): Promise<any[]> {
    return this.service.findAll();
  }

  @Get('/all_datas')
  async allDatas(): Promise<any[]> {
    return this.service.findAll();
  }

  @Get('/page')
  async getPage() {

  }

  @Post('/update')
  async update(@Body() dto: any) {
    return this.service.update(dto);
  }

  @Post('/create')
  async create(@Body() dto: any) {
    return this.service.add(dto);
  }

  @Post('/removes')
  async removes() {

  }

}