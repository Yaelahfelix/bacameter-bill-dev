const router = require('express').Router();
const petugasRoutes = require('../apps/controller/Petugas.controller');
const verifyToken = require('../apps/middleware/verifyToken');

router.get('/', petugasRoutes.getAll);
router.get('/:id', petugasRoutes.getById);
router.post('/', petugasRoutes.create);
router.put('/:id', petugasRoutes.update);
router.delete('/:id', verifyToken, petugasRoutes.destroy);

module.exports = router;