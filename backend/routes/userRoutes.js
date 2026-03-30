const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const multer = require('multer');
const path = require('path');


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

router.get('/', userController.getAllUsers);


router.get('/topics', userController.getTopics);
router.post('/topics', userController.createTopic);
router.post('/topics/delete', userController.deleteTopic);
router.post('/indicators', userController.createIndicator);
router.post('/indicators/delete', userController.deleteIndicator);

router.get('/stats', userController.getStats);
router.get('/settings', userController.getSettings);
router.post('/settings', userController.updateSettings);

router.post('/create', userController.createUser);
router.post('/submit-assessment', userController.submitAssessment);
router.post('/submit-evaluation', userController.submitEvaluation);
router.put('/profile', userController.updateProfile);
router.post('/delete', userController.deleteUser);
router.post('/reset-password', userController.resetPassword);


router.post('/upload-evidence', upload.single('file'), userController.uploadEvidence);

module.exports = router;