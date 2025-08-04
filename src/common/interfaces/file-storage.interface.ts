export interface UploadParams {
  fileName: string;
  fileType: string;
  body: Buffer;
  destination?: string;
}

export abstract class FileStorage {
  abstract upload(file: UploadParams): Promise<{ url: string; key?: string }>;
  abstract delete?(key: string): Promise<void>;
  abstract getBucketObjects(): Promise<any[]>;
}
