const router        = require('express').Router();
const HasilbacaController    = require('../apps/controller/hasilbaca.controller');
// const updatetes = require('../apps/controller/hasilbaca.controller');
const verifyToken   = require('../apps/middleware/verifyToken');
const updatetes = require('../apps/controller/hasilbaca.controller').updatetes;

router.get('/petugas/:tahunbln', verifyToken, HasilbacaController.getAllByPetugas);
router.get('/bacaulang/:tahunbln', verifyToken, HasilbacaController.getAllByPetugasBacaUlang);
router.get('/detail-konfirmasi/:tahunbln/:rayon_id', verifyToken, HasilbacaController.getDetailKonformasi);
router.get('/detail-konfirmasi-bculang/:tahunbln/:rayon_id', verifyToken, HasilbacaController.getDetailKonformasiBacaUlang);
router.get('/', HasilbacaController.getAll);
router.get('/:periode/:no_pelanggan', HasilbacaController.getDetail);
router.post('/', HasilbacaController.create);
router.post('/:periode/:no_pelanggan', HasilbacaController.update);
router.put('/verif-bculang/:drd_id', HasilbacaController.update_hasilbaca);
router.post('/bacamandiri/:periode/:no_pelanggan', HasilbacaController.bacamandiri);
router.get('/bacamandiri/databaca/:periode/:no_pelanggan', HasilbacaController.getdatabacamandiri);
router.delete('/:id', HasilbacaController.delete);

module.exports = router;