import { s3Config } from './../../utils/multer/s3Config';
import { S3Service } from '../../utils/multer/s3.services'
import { CreateSignedUrlInput, DeleteAssetsInput } from './asset.validation';
import { Readable } from 'stream';

interface SignedUrlData {
    uploadUrl: string;
    assetKey: string;
    publicUrl: string;
}

export class AssetService {
  private s3Service: S3Service;

  constructor() {
    this.s3Service = new S3Service();
  }

  async createPreSignedUrl(data: CreateSignedUrlInput, userId: string): Promise<SignedUrlData> {
    const { fileName, contentType } = data;
    
    
    const s3Response = await this.s3Service.createPreSignedUploadUrl(fileName, contentType, userId);
    
    
    
    
    console.log(`Asset metadata prepared for upload by user ${userId}.`);

    return {
        uploadUrl: s3Response.uploadUrl,
        assetKey: s3Response.key,
        publicUrl: s3Response.publicUrl,
    };
  }
  
  async getAssetStream(assetKey: string): Promise<{ stream: Readable; contentType: string }> {
    
    
    const stream = await this.s3Service.getAssetReadStream(assetKey);
    
    
    const contentType = assetKey.includes('.mp4') ? 'video/mp4' : 
                        assetKey.includes('.jpg') ? 'image/jpeg' : 
                        'application/octet-stream';
                        
    return { stream, contentType };
  }
  
  async deleteAssets(data: DeleteAssetsInput, userId: string): Promise<number> {
    const { assetKeys } = data;
    
    
    
    await this.s3Service.deleteAssets(assetKeys);
    
    
    
    console.log(`User ${userId} deleted ${assetKeys.length} assets.`);
    return assetKeys.length;
  }
}