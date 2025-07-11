const fs = require('fs');
const path = require('path');

module.exports = class downloadController {
  static async download(req, res, next) {
    try {
      const filePath = path.join(__dirname, '../../public/', 'app.apk');

      if (fs.existsSync(filePath)) {
        const customFilename = 'bacameter.apk';

        res.setHeader('Content-disposition', 'attachment; filename=' + customFilename);
        res.setHeader('Content-type', 'application/vnd.android.package-archive');

        const fileStream = fs.createReadStream(filePath);
        fileStream.pipe(res);
      } else {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }
};
