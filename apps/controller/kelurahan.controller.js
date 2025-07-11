const db = require('../config/connection');

module.exports = class KelurahanController {
  static async getAll(req, res, next) {
    try {
      const data = await db('kelurahan')
        .select('kelurahan.*', 'kecamatan.nama as kecamatan_nama')
        .join('kecamatan', 'kelurahan.kec_id', '=', 'kecamatan.id')
        .orderBy('id', 'asc')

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
      const data = await db('kelurahan')
        .select('kelurahan.*', 'kecamatan.nama as kecamatan_nama')
        .join('kecamatan', 'kelurahan.kec_id', '=', 'kecamatan.id')
        .where('kelurahan.id', id)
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
      const { kec_id, nama } = req.body;

      await db('kelurahan').insert({ kec_id, nama });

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
      const { kec_id, nama } = req.body;

      const data = await db('kelurahan').select('*').where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('kelurahan').where({ id }).update({ kec_id, nama });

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

      const data = await db('kelurahan').select('*').where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('kelurahan').where({ id }).del();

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
