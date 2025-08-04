// s3-storage.service.ts
import {
  FileStorage,
  UploadParams,
} from "@/common/interfaces/file-storage.interface";
import { EnvService } from "@/infra/env/env.service";
import {
  DeleteObjectCommand,
  ListObjectsV2Command,
  S3Client,
} from "@aws-sdk/client-s3";
import { Injectable } from "@nestjs/common";
import { v4 as uuidv4 } from "uuid";

@Injectable()
export class S3StorageService implements FileStorage {
  private s3: S3Client;
  private bucket: string;

  constructor(private readonly envService: EnvService) {
    this.s3 = new S3Client({
      region: this.envService.get("BUCKET_REGION"),
      endpoint: `https://${this.envService.get("BUCKET_NAMESPACE")}.compat.objectstorage.${this.envService.get("BUCKET_REGION")}.oraclecloud.com`,
      credentials: {
        accessKeyId: this.envService.get("BUCKET_ACCESS_KEY"),
        secretAccessKey: this.envService.get("BUCKET_SECRET_KEY"),
      },
      forcePathStyle: true,
      apiVersion: "v4",
    });
    this.bucket = this.envService.get("BUCKET_BUCKET");
  }

  async upload(file: UploadParams) {
    const uuid = uuidv4();

    const key = file.destination
      ? `${file.destination}/${uuid}-${file.fileName}`
      : `${uuid}-${file.fileName}`;

    // const uploadParams = {
    //   Bucket: this.bucket,
    //   Key: key,
    //   Body: file.body,
    //   ContentType: file.fileType,
    // };

    // const command = new PutObjectCommand(uploadParams);

    // const response = await this.s3.send(command);

    const url = `https://${this.bucket}.s3.${this.envService.get("BUCKET_REGION")}.amazonaws.com/${key}`;
    return { url, key };
  }

  async getBucketObjects() {
    const command = new ListObjectsV2Command({ Bucket: this.bucket });
    const response = await this.s3.send(command);
    return response.Contents || [];
  }

  async delete(key: string): Promise<void> {
    await this.s3.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
    );
  }
}
