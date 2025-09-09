const ExcelRow = require('../models/excelrow');
const XLSX = require('xlsx');

module.exports.uploadExcel = async (req, res) => {
  try {
    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const sheet = workbook.SheetNames[0];
    const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheet]);

    await ExcelRow.insertMany(data);

    res.status(200).json({ message: 'Excel data saved to MongoDB' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports.getExcelData = async (req, res) => {
  try {
    const data = await ExcelRow.find({});
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};