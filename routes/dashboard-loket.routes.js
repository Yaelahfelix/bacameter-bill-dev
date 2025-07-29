const router = require("express").Router();
const controller = require("../apps/controller/dashboard-loket.controller");

router.get("/", controller.getAll);

module.exports = router;
