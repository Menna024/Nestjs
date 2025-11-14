import multer from 'multer';

export const fileTypes= {
    images:["image/jpeg", "image/png", "image/gif", "image/webp"]
}

export const uploadFile =(
    {
        fileType = fileTypes.images,
    }:{
        fileType?:string[]
    }
):multer.Multer => {
    const storage = multer.memoryStorage(); 

    const fileFilter = (req:Express.Request, file:Express.Multer.File, cb:multer.FileFilterCallback) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } 
        else if (fileType.includes(file.mimetype)) {
            cb(null, true);
        } 
        else {
            cb(new Error('Only image files are allowed!'));
        }
    };
    return multer({ storage, fileFilter });
}