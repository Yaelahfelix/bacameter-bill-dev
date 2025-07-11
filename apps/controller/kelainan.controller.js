const db = require('../config/connection');

module.exports = class KelainanController {
  static async getAll(req, res, next) {
    try {
      const data = await db('kelainan').select();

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
      const data = await db('kelainan').select('*').where({ id }).first();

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

  static async createKelainan(req, res, next) {
    try {
      const { nama_kelainan, keterangan, is_taksir } = req.body;

      await db('kelainan').insert({ nama_kelainan, keterangan, is_taksir });

      return res.status(200).json({
        success: true,
        message: 'Success create',
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async updateKelainan(req, res, next) {
    try {
      const id = req.params.id;
      const { nama_kelainan, keterangan, is_taksir } = req.body;

      const data = await db('kelainan').select('*').where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('kelainan').where({ id }).update({ nama_kelainan, keterangan, is_taksir });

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

      const data = await db('kelainan').select('*').where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('kelainan').where({ id }).del();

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
