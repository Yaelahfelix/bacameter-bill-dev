const db = require('../config/connection');

module.exports = class MateraiController {
  static async getAll(req, res, next) {
    try {
      const data = await db('materai').select('id', 'min', 'max', 'by_materai');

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
      const data = await db('materai').select('*').where('id', id).first();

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

  static async createMaterai(req, res, next) {
    try {
      const { min, max, by_materai } = req.body;

      await db('materai').insert({ min, max, by_materai });

      return res.status(200).json({
        success: true,
        message: 'Success create',
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async updateMaterai(req, res, next) {
    try {
      const id = req.params.id;
      const { min, max, by_materai } = req.body;

      const data = await db('materai').select('*').where('id', id).first();
      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('materai').where('id', id).update({ min, max, by_materai });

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

      const data = await db('materai').select('*').where('id', id).first();
      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('materais').where('id', id).del();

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
