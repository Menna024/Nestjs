import { Readable } from 'stream';


interface SignedUrlResponse {
  uploadUrl: string;
  key: string;
  publicUrl: string;
}

export class S3Service {
  private bucketName = process.env.AWS_BUCKET_NAME;
  private region = process.env.AWS_REGION ;


  constructor() {
    console.log(`S3Service initialized for bucket: ${this.bucketName}`);
  }

  async createPreSignedUploadUrl(fileName: string, contentType: string, userId: string): Promise<SignedUrlResponse> {
    

    const fileKey = `user-uploads/${userId}/pre-signed/${Date.now()}-${fileName}`;
    const mockUploadUrl = `https://presigned-url-mock.com/upload?key=${fileKey}&type=${contentType}`;
    
    console.log(`Generated signed URL for: ${fileKey}`);

    return {
      uploadUrl: mockUploadUrl,
      key: fileKey,
      publicUrl: `https://${this.bucketName}.s3.${this.region}.amazonaws.com/${fileKey}`,
    };
  }
  
  async uploadFileDirect(file: Express.Multer.File, pathPrefix: string): Promise<string> {
    const fileKey = `${pathPrefix}/${Date.now()}-${file.originalname}`;
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    console.log(`Mocking direct file upload to S3. Key: ${fileKey}`);
    await new Promise(resolve => setTimeout(resolve, 100)); 

    return `https://${this.bucketName}.s3.${this.region}.amazonaws.com/${fileKey}`;
  }

  async getAssetReadStream(assetKey: string): Promise<Readable> {
    
    
    const mockStream = new Readable();
    mockStream._read = () => {}; 
    
    
    mockStream.push(`This is a mock data stream for asset: ${assetKey}.`);
    mockStream.push('This is the second chunk of data.');
    mockStream.push(null); 
    
    console.log(`Created readable stream for asset: ${assetKey}`);
    return mockStream;
  }

  async deleteAssets(assetKeys: string[]): Promise<void> {
    
    
    console.log(`Attempting to delete assets: ${assetKeys.join(', ')}`);
    
    await new Promise(resolve => setTimeout(resolve, 50)); 
  }
}