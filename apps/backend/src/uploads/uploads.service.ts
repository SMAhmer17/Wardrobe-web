import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { StorageService } from '../storage/storage.service.js';

@Injectable()
export class UploadsService {
  constructor(private readonly storage: StorageService) {}

  async upload(file: Express.Multer.File) {
    const ext = file.originalname.split('.').pop() ?? 'jpg';
    const key = `${randomUUID()}.${ext}`;
    const url = await this.storage.upload(key, file.buffer, file.mimetype);
    return { url };
  }
}
