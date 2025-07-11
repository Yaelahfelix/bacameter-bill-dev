const db = require('../config/connection');

module.exports = class RayonController {
  static async getAll(req, res, next) {
    try {
      const data = await db('rayon')
        .select('rayon.id', 'rayon.nama', 'wilayah.nama as wilayah')
        .leftJoin('wilayah', 'rayon.wilayah_id', 'wilayah.id');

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
      const data = await db('rayon')
        .select('rayon.id', 'rayon.nama', 'rayon.kode_rayon','wilayah.nama as wilayah', 'rayon.created_at', 'rayon.updated_at')
        .leftJoin('wilayah', 'rayon.wilayah_id', 'wilayah.id')
        .where('rayon.id', id)
        .first();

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
      const { nama, wilayah_id } = req.body;

      await db('rayons').insert({ nama, wilayah_id });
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
      const { nama, wilayah_id } = req.body;

      const dt = await db('rayons').select('*').where({ id }).first();
      if (!dt) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('rayons').where({ id }).update({ nama, wilayah_id });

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

      const dt = await db('rayon').select('*').where({ id }).first();
      if (!dt) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('rayon').where({ id }).del();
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
