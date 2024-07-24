import { Body, Controller, Get, Post } from "@nestjs/common";
import { MongoService } from "@/common/sercives/mongodb.service";

export class MongodbController<CreateDto = any, Dto = any> {
  service: MongoService;

  constructor(_service: MongoService) {
    this.service = _service;
  }

  @Get()
  async index(): Promise<Dto[]> {
    return this.service.findAll();
  }

  @Get('/all_datas')
  async allDatas(): Promise<Dto[]> {
    return this.service.findAll();
  }

  @Get('/page')
  async getPage() {

  }

  @Post('/update')
  async update(@Body() dto: CreateDto) {
    return this.service.update(dto);
  }

  @Post('/create')
  async create(@Body() dto: CreateDto) {
    return this.service.add(dto);
  }

  @Post('/removes')
  async removes() {

  }

}