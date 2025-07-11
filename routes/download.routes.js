const router = require('express').Router();
const controller = require('../apps/controller/Apk.controller');

router.get('/', controller.download);

module.exports = router;