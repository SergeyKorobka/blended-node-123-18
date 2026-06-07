import multer from "multer";

export const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 2 * 1024 * 1024,
    },
    fileFilter: (req, file, cb) => {
        const allowType = 'image/';
        if (file.mimetype.startsWith(allowType)) {
            cb(null, true);
        } else {
            cb(new Error('Only allow type'), false);
        }
    }
})
