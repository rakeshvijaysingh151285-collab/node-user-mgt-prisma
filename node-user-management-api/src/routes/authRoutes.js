const { Router } = require('express');
const multer = require('multer');
const { authController } = require('../controllers/authController');
const { validateRequest } = require('../middleware/validation');
const { registerSchema, loginSchema } = require('../validators');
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

router.post('/register', upload.single('avatar'), validateRequest(registerSchema), (req, res) => authController.register(req, res));
router.post('/login', validateRequest(loginSchema), (req, res) => authController.login(req, res));
router.post('/logout', authenticate, (req, res) => authController.logout(req, res));
router.post('/refresh-token', (req, res) => authController.refreshToken(req, res));

module.exports = router;
