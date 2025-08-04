import { FileStorage } from "@/common/interfaces/file-storage.interface";
import { EnvModule } from "@/infra/env/env.module";
import { Module } from "@nestjs/common";
import { S3StorageService } from "./s3-storage.service";

@Module({
  imports: [EnvModule],
  providers: [
    S3StorageService,
    {
      provide: FileStorage,
      useClass: S3StorageService,
    },
  ],
  exports: [FileStorage],
})
export class StorageModule {}
