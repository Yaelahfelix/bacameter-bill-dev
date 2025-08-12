const router = require("express").Router();
const controller = require("../apps/controller/sinkrondata.controller");

router.post("/", controller.sinkronData);

module.exports = router;
