import { Router, Request, Response, NextFunction } from 'express';
import { AssetService } from './asset.service';
import { 
    createSignedUrlValidation,
    getAssetByPathValidation,
    deleteAssetsValidation
} from './asset.validation';

declare global {
  namespace Express {
    interface Request {
      user?: { id: string };
    }
  }
}

const router = Router();
const assetService = new AssetService();

const validation = (schema: any) => (req: Request, res: Response, next: NextFunction) => next(); 
const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    
    req.user = { id: 'auth-user-123' }; 
    next();
};

router.post(
  '/create-signed-url',
  authMiddleware,
  validation(createSignedUrlValidation),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const data = req.body;

      const signedUrlData = await assetService.createPreSignedUrl(data, userId);

      res.status(200).json({
        message: 'Pre-signed URL generated successfully for upload.',
        data: signedUrlData,
      });
    } catch (error) {
      next(error);
    }
  }
);

router.get(
  '/stream/:assetKey',
  authMiddleware,
  validation(getAssetByPathValidation), 
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { assetKey } = req.params;
      
      
      const { stream, contentType } = await assetService.getAssetStream(assetKey);

      
      res.set('Content-Type', contentType);
      res.set('Accept-Ranges', 'bytes');
      
      
      stream.pipe(res);
      
      stream.on('error', (err) => {
          console.error('Stream error:', err);
          res.status(500).send('Error streaming asset.');
      });
      
    } catch (error) {
      next(error);
    }
  }
);

router.post(
  '/delete',
  authMiddleware,
  validation(deleteAssetsValidation),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user!.id;
      const data = req.body;

      const deletedCount = await assetService.deleteAssets(data, userId);

      res.status(200).json({
        message: `${deletedCount} asset(s) deleted successfully.`,
        data: { deletedCount },
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;