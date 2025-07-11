const router        = require('express').Router();
const controller    = require('../apps/controller/periode.controller');

router.get('/', controller.getAll);
router.get('/:tahunbln', controller.getDetail);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

module.exports = router;