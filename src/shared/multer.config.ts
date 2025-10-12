import { diskStorage } from 'multer';
import { extname, join } from 'path';

export const multerConfig = {
  storage: diskStorage({
    destination: (req, file, cb) => {
      const folder =
        file.fieldname === 'profilePicture'
          ? join(process.cwd(), 'uploads/avatars')
          : file.fieldname === 'backgroundPicture'
          ? join(process.cwd(), 'uploads/backgrounds')
          : join(process.cwd(), 'uploads/misc');

      cb(null, folder);
    },
    filename: (req, file, cb) => {
      const unique = Date.now();
      const ext = extname(file.originalname);
      cb(null, `${file.fieldname}-${unique}${ext}`);
    },
  }),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
};