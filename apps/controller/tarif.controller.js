const db = require('../config/connection');

module.exports = class TarifController {
  static async getAll(req, res, next) {
    try {
      const data = await db('tarif')
        .select('tarif.*', 'golongan.kode_golongan', 'golongan.nama', 'golongan.kode_akun')
        .leftJoin('golongan', 'tarif.golongan_id', 'golongan.id').where('golongan.aktif',1);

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
      const data = await db('tarif')
        .select('tarif.*', 'golongan.kode_golongan', 'golongan.nama', 'golongan.kode_akun')
        .leftJoin('golongan', 'tarif.golongan_id', 'golongan.id')
        .where('tarif.id', id)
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
      const { golongan_id, min, max, harga, istetap } = req.body;
      
      await db('tarif').insert({ golongan_id, min, max, harga, istetap })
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

  static async update(req, res, next) {
    try {
      const id = req.params.id;
      const { golongan_id, min, max, harga, istetap } = req.body;
      
      const dt = await db('tarif').select('*').where({ id }).first();
      if (dt == null) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('tarif').where({ id }).update({ golongan_id, min, max, harga, istetap });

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

      const dt = await db('tarif').select('*').where({ id }).first();
      if (dt == null) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('tarif').where({ id }).del();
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
