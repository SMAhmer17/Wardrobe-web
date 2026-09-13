import { Injectable } from '@nestjs/common';
import type { SupabaseClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';

const BUCKET = 'product-images';

@Injectable()
export class UploadsService {
  async upload(client: SupabaseClient, file: Express.Multer.File) {
    const ext = file.originalname.split('.').pop() ?? 'jpg';
    const path = `${randomUUID()}.${ext}`;

    const { error } = await client.storage
      .from(BUCKET)
      .upload(path, file.buffer, { contentType: file.mimetype });
    if (error) throw error;

    const { data } = client.storage.from(BUCKET).getPublicUrl(path);
    return { url: data.publicUrl };
  }
}
