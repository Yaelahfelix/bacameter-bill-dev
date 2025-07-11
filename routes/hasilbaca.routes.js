const router        = require('express').Router();
const controller    = require('../apps/controller/hasilbaca.controller');
const verifyToken   = require('../apps/middleware/verifyToken');

router.get('/petugas/:tahunbln', verifyToken, controller.getAllByPetugas);
router.get('/bacaulang/:tahunbln', verifyToken, controller.getAllByPetugasBacaUlang);
router.get('/detail-konfirmasi/:tahunbln/:rayon_id', verifyToken, controller.getDetailKonformasi);
router.get('/detail-konfirmasi-bculang/:tahunbln/:rayon_id', verifyToken, controller.getDetailKonformasiBacaUlang);
router.get('/', controller.getAll);
router.get('/:periode/:no_pelanggan', controller.getDetail);
router.post('/', controller.create);
router.post('/:periode/:no_pelanggan', controller.update);
router.post('/bacamandiri/:periode/:no_pelanggan', controller.bacamandiri);
router.get('/bacamandiri/databaca/:periode/:no_pelanggan', controller.getdatabacamandiri);
router.delete('/:id', controller.delete);

module.exports = router;