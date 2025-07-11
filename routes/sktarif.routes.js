const router        = require('express').Router();
const controller    = require('../apps/controller/sktarif.controller');

router.get('/', controller.getAll);
router.get('/:id', controller.getDetail);
router.post('/', controller.createSkTarif);
router.put('/:id', controller.updateSkTarif);
router.delete('/:id', controller.delete);

module.exports = router;