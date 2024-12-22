import { Body, Controller, Get, Post } from "@nestjs/common";
import { MediaService } from "./abook.service";

@Controller('abook')
export class MediaController {

  constructor(private mediaService: MediaService) { }

  @Get()
  async index(){
    return 'Wellcome to Book ';
  }

  @Get("getLinkVideo")
  async getVideoInfo(@Body() body: any) {
    const data = this.mediaService.ssVideo(
      body.url || "https://www.youtube.com/watch?v=Rb0UmrCXxVA"
    );
    return data;
  }

}
