const db = require('../config/connection');

module.exports = class SkTarifController {
  static async getAll(req, res, next) {
    try {
      const data = await db('sktarif').select('*');
      
      return res.status(200).json({
        success: true,
        message: "success get all data",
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
      const data = await db('sktarif').select('*').where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }
      
      return res.status(200).json({
        success: true,
        message: "success get detail",
        data: data
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async createSkTarif(req, res, next) {
    try {
      const { tahun, no_sk, aktif } = req.body;
      
      await db('sktarif').insert({ tahun, no_sk, aktif })
        .catch((err) => {
          return res.status(400).json({
            success: false,
            message: err.message
          });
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

  static async updateSkTarif(req, res, next) {
    try {
      const id = req.params.id;
      const { tahun, no_sk, aktif } = req.body;
      
      const dt = await db('sktarif').select('*').where({ id }).first();
      if (dt == null) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('sktarif').where({ id }).update({ tahun, no_sk, aktif });

      return res.status(200).json({
        success: true,
        message: "success update"
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const id = req.params.id;

      const dt = await db('sktarif').select('*').where({ id }).first();
      if (dt == null) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('sktarif').where({ id }).del();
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
