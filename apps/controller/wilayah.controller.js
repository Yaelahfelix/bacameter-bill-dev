const db = require('../config/connection');

module.exports = class WilayahController {
  static async getAll(req, res, next) {
    try {
      const data = await db('wilayah').select('*');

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
      const data = await db('wilayah').select('*').where({ id }).first();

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

  static async create(req, res, next) {
    try {
      const { nama } = req.body;
      
      await db('wilayah').insert({ nama });
      return res.status(200).json({
        success: true,
        message: "success create"
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const id = req.params.id;
      const { nama } = req.body;
      
      const dt = await db('wilayah').select('*').where({ id }).first();
      if (dt == null) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('wilayah').where({ id }).update({ nama });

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

      const dt = await db('wilayah').select('*').where({ id }).first();
      if (dt == null) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('wilayah').where({ id }).del();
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
