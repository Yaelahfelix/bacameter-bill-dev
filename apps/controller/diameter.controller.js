const db = require('../config/connection');

module.exports = class DiameterController {
  static async getAll(req, res, next) {
    try {
      const data = await db('diameters').select('*');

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
      const data = await db('diameters').select('*').where({ id }).first();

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
      const { nama, by_pemeliharaan, by_administrasi } = req.body;

      await db('diameters').insert({ nama, by_pemeliharaan, by_administrasi });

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
      const { nama, by_pemeliharaan, by_administrasi } = req.body;

      const data = await db('diameters').select('*').where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('diameters').where({ id }).update({ nama, by_pemeliharaan, by_administrasi });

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

      const data = await db('diameters').select('*').where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Data not found',
        });
      }

      await db('diameters').where({ id }).del();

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
