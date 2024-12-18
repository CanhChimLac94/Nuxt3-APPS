import { Module } from "@nestjs/common";
import { MediaController } from "./abook.controller";
import { MediaService } from "./abook.service";

@Module({
    controllers: [MediaController],
    providers: [MediaService]
})
export class MediaModule { }
