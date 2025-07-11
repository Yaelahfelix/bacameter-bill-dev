const db = require('../config/connection');

module.exports = class GolonganController {
  static async getAll(req, res, next) {
    try {
      const data = await db('golongan AS gl').where('gl.aktif', '1')
            .select('gl.id', 'gl.kode_golongan', 'gl.nama', 'gl.kode_akun', 'gl.administrasi', 'gl.pemeliharaan', 'gl.retribusi', 'gl.idsktarif', 'sk.tahun', 'gl.denda1', 'gl.persendenda1', 'gl.denda2', 'gl.denda3', 'gl.minpakai', 'sk.nomor_sk', 'sk.aktif')
            .leftJoin('sktarif AS sk', 'sk.id', '=', 'gl.idsktarif');

      return res.status(200).json({
        success: true,
        message: 'Success get all data',
        data: data,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getDetail(req, res, next) {
    try {
      const id = req.params.id;
      const data = await db('golongan AS gl')
        .select('gl.id', 'gl.kode_golongan', 'gl.nama', 'gl.kode_akun', 'gl.administrasi', 'gl.pemeliharaan', 'gl.retribusi', 'pelayanan', 'gl.denda1', 'gl.persendenda1', 'gl.denda2', 'gl.denda3', 'gl.minpakai', 'gl.idsktarif', 'sk.tahun', 'sk.nomor_sk', 'sk.aktif')
        .leftJoin('sktarif AS sk', 'sk.id', '=', 'gl.idsktarif')
        .where('gl.id', id)
        .first();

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

  static async create(req, res, next) {
    try {
      const { kode_golongan, nama, kode_akun, administrasi, pemeliharaan, denda1, persendenda1, denda2, denda3, minpakai, idsktarif, retribusi, pelayanan } = req.body;
      
      const sktarifData = await db('sktarif').select('*').where('id', idsktarif).first();

      if (!sktarifData) {
        return res.status(404).json({
          success: false,
          message: `SK Tarif with id ${idsktarif} is empty`,
        });
      }

      await db('golongan').insert({
        kode_golongan, nama, kode_akun, administrasi, pemeliharaan, denda1, persendenda1, denda2, denda3, minpakai, idsktarif, retribusi, pelayanan
      });

      return res.status(200).json({
        success: true,
        message: 'Success create',
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const id = req.params.id;
      const { kode_golongan, nama, kode_akun, administrasi, pemeliharaan, denda1, persendenda1, denda2, denda3, minpakai, idsktarif, retribusi, pelayanan } = req.body;
      
      const data = await db('golongan').select('*').where('id', id).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('golongan').where('id', id).update({
        kode_golongan, nama, kode_akun, administrasi, pemeliharaan, denda1, persendenda1, denda2, denda3, minpakai, idsktarif, retribusi, pelayanan
      });

      return res.status(200).json({
        success: true,
        message: 'Success update',
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const id = req.params.id;

      const data = await db('golongan').select('*').where('id', id).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('golongan').where('id', id).del();

      return res.status(200).json({
        success: true,
        message: 'Success delete',
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }
};
