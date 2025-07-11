const router = require('express').Router();
const controller = require('../apps/controller/Auth.controller');

//Route auth Petugas
router.post('/', controller.login);

module.exports = router;