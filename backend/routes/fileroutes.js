const express = require('express');
const router = express.Router();
const multer = require('multer');
const {uploadExcel, getExcelData} = require('../controllers/filecontroller');

const upload = multer({ storage: multer.memoryStorage() });



router.post('/upload-excel', upload.single('file'),uploadExcel);

router.get('/get-excel-data', getExcelData);

module.exports = router;