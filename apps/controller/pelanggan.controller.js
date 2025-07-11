const db = require('../config/connection');

module.exports = class PelangganController {
  static async getAllByPetugas(req, res, next) {
    try {
      let { page, limit } = req.query;
      const Petugas = req.user;

      page = parseInt(page) || 1;
      limit = parseInt(limit) || 10;

      const offset = (page - 1) * limit;

      const dt_petugas = await db('rutebaca_petugas_r').select('rayon_id').where({
        petugas_id: Petugas.id
      });

      const rayonId = dt_petugas.map(item => item.rayon_id);

      const data = await db('pelanggan').select('id', 'nama', 'no_pelanggan', 'alamat').whereIn('rayon_id', rayonId).offset(offset).limit(limit);

      return res.status(200).json({
        success: true,
        message: "success get all data",
        total: data.length,
        data: data
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      let { page, limit } = req.query;

      page = parseInt(page) || 1;
      limit = parseInt(limit) || 10;

      const offset = (page - 1) * limit;

      const data = await db('pelanggan').select('id', 'nama', 'no_pelanggan', 'alamat').offset(offset).limit(limit);

      return res.status(200).json({
        success: true,
        message: "success get all data",
        total: data.length,
        data: data
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getDetail(req, res, next) {
    try {
      const id = req.params.id;
      const data = await db('pelanggan').select('*').where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Success get detail',
        data: data,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async createPelanggan(req, res, next) {
    try {
      const { status, no_pelanggan, no_lama, no_kartu, nama, alamat, tmp_lahir, tgl_lahir, no_ktp, no_kk, no_telp, no_hp, email, pekerjaan, jumlah_penghuni, jenis_bangunan, kepemilikan, nama_pemilik, merek_id, no_meter, golongan_id, wilayah_id, rayon_id, jalan_id, diameter_id, kec_id, kel_id, latitude, longitude, tgl_pasif, tgl_pasang, tgl_aktif, mbr, urutanbaca } = req.body;

      await db('pelanggan').insert({
        status, no_pelanggan, no_lama, no_kartu, nama, alamat, tmp_lahir, tgl_lahir, no_ktp, no_kk, no_telp, no_hp, email, pekerjaan, jumlah_penghuni, jenis_bangunan, kepemilikan, nama_pemilik, merek_id, no_meter, golongan_id, wilayah_id, rayon_id, jalan_id, diameter_id, kec_id, kel_id, latitude, longitude, tgl_pasif, tgl_pasang, tgl_aktif, mbr, urutanbaca
      });

      return res.status(200).json({
        success: true,
        message: "success create"
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async updatePelanggan(req, res, next) {
    try {
      const id = req.params.id;
      const { status, no_pelanggan, no_lama, no_kartu, nama, alamat, tmp_lahir, tgl_lahir, no_ktp, no_kk, no_telp, no_hp, email, pekerjaan, jumlah_penghuni, jenis_bangunan, kepemilikan, nama_pemilik, merek_id, no_meter, golongan_id, wilayah_id, rayon_id, jalan_id, diameter_id, kec_id, kel_id, latitude, longitude, tgl_pasif, tgl_pasang, tgl_aktif, mbr, urutanbaca } = req.body;

      const dt = await db('pelanggan').select('*').where({ id }).first();

      if (!dt) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('pelanggan').where({ id }).update({
        status, no_pelanggan, no_lama, no_kartu, nama, alamat, tmp_lahir, tgl_lahir, no_ktp, no_kk, no_telp, no_hp, email, pekerjaan, jumlah_penghuni, jenis_bangunan, kepemilikan, nama_pemilik, merek_id, no_meter, golongan_id, wilayah_id, rayon_id, jalan_id, diameter_id, kec_id, kel_id, latitude, longitude, tgl_pasif, tgl_pasang, tgl_aktif, mbr, urutanbaca
      });

      return res.status(200).json({
        success: true,
        message: "success update"
      });
    } catch (error) {
      console.error(error.message);
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const id = req.params.id;

      const dt = await db('pelanggan').select('*').where({ id }).first();

      if (!dt) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('pelanggan').where({ id }).del();
      return res.status(200).json({
        success: true,
        message: "success delete"
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }
};
