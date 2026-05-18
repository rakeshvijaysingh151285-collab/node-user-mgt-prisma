const { Router } = require('express');
const multer = require('multer');
const { userController } = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');
const config = require('../config');

const router = Router();
const upload = multer({
  dest: config.upload.uploadDir,
  fileFilter: (req, file, cb) => {
    if (config.upload.allowedFileTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  },
  limits: { fileSize: config.upload.maxFileSize }
});

router.use(authenticate);

router.get('/me', (req, res) => userController.getMe(req, res));
router.get('/', (req, res) => userController.getAll(req, res));
router.get('/:id', (req, res) => userController.getById(req, res));
router.put('/:id', (req, res) => userController.update(req, res));
router.delete('/:id', (req, res) => userController.delete(req, res));
router.post('/images/upload', upload.single('image'), (req, res) => userController.uploadImage(req, res));
router.get('/images', (req, res) => userController.getUserImages(req, res));
router.delete('/images/:imageId', (req, res) => userController.deleteImage(req, res));

module.exports = router;
