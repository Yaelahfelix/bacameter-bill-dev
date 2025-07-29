const multer = require('multer');
const fs = require('fs');
const path = require('path');

const storage = multer.diskStorage({
  destination: async function (req, file, cb)  {
    let uploadPath;
    if (typeof req.body.flagreq_bc_ulang == 'undefined' || req.body.flagreq_bc_ulang == 0) {
      if (file.fieldname === 'foto_meter') {
        uploadPath = path.join('public', req.body.periode, 'foto_meter');
      } else if (file.fieldname === 'foto_rumah') {
        uploadPath = path.join('public', req.body.periode, 'foto_rumah');
      } else if (file.fieldname === 'video_meter') {
        uploadPath = path.join('public', req.body.periode, 'video_meter');
      } else if (file.fieldname === 'fotometer_thumnail') {
        uploadPath = path.join('public', req.body.periode, 'fotometer_thumnail');
      } else {
        return cb('Invalid fieldname', null);
      }
    } else if (req.body.flagreq_bc_ulang == 1) {

      if (file.fieldname === 'foto_meter') {
        uploadPath = path.join('public', req.body.periode, 'foto_meter', 'baca_ulang');
      } else if (file.fieldname === 'foto_rumah') {
        uploadPath = path.join('public', req.body.periode, 'foto_rumah', 'baca_ulang');
      } else if (file.fieldname === 'video_meter') {
        uploadPath = path.join('public', req.body.periode, 'video_meter', 'baca_ulang');
      } else if (file.fieldname === 'fotometer_thumnail') {
        uploadPath = path.join('public', req.body.periode, 'fotometer_thumnail', 'baca_ulang');
      } else {
        return cb('Invalid fieldname', null);
      }

    } else 
      if (file.fieldname === 'foto_meter') {
        uploadPath = path.join('public', req.body.periode, 'foto_meter');
      } else if (file.fieldname === 'foto_rumah') {
        uploadPath = path.join('public', req.body.periode, 'foto_rumah');
      } else if (file.fieldname === 'video_meter') {
        uploadPath = path.join('public', req.body.periode, 'video_meter');
      } else if (file.fieldname === 'fotometer_thumnail') {
        uploadPath = path.join('public', req.body.periode, 'fotometer_thumnail');
      } else {
        return cb('Invalid fieldname', null);
    }

    if (!uploadPath) {
      return cb('Invalid upload path', null);
    }

    fs.mkdir(uploadPath, { recursive: true }, function (err) {
      if (err) {
        console.error('Failed to create directory', err);
        return cb(err, null);
      }

   
      cb(null, uploadPath);
    });


  },  
  filename: async (req, file, cb) => {
    const index = file.originalname.split('.').length;
    cb(null, req.params.no_pelanggan + '.' + file.originalname.split('.')[index - 1]);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: "15MB",
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'video/mp4') {
      return cb(null, true);
    } else {
      return cb("Invalid file format. Only JPEG, PNG, and MP4 files are allowed.", false);
    }
  },
});

module.exports = upload;
