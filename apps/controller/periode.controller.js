const db = require('../config/connection');

module.exports = class DaftarbacameterController {
  static async getAll(req, res, next) {
    try {
      const data = await db('daftarbacameter')
        .select('*')
        .where('aktif',"1")
        .orderBy('tahunbln', 'desc');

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
      const tahunbln = req.params.tahunbln;
      const data = await db('daftarbacameter').select('*').where({ tahunbln }).first();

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
      const { tahunbln, namabulan, jumpelanggan, sudahbaca, belumbaca, jumpakai, totalrekening, totalkelainan, totaltaksir, totaladafotorumah, aktif } = req.body;

      await db('daftarbacameter').insert({ tahunbln, namabulan, jumpelanggan, sudahbaca, belumbaca, jumpakai, totalrekening, totalkelainan, totaltaksir, totaladafotorumah, tanggaldibuat: new Date(), aktif })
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
      const { tahunbln, namabulan, jumpelanggan, sudahbaca, belumbaca, jumpakai, totalrekening, totalkelainan, totaltaksir, totaladafotorumah, tanggaldibuat, aktif } = req.body;

      const dt = await db('daftarbacameter').select('*').where({ id }).first();

      if (!dt) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('daftarbacameter').where({ id }).update({ 
        tahunbln, namabulan, jumpelanggan, sudahbaca, belumbaca, jumpakai, totalrekening, totalkelainan, totaltaksir, totaladafotorumah, tanggaldibuat, aktif 
      });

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

      const dt = await db('daftarbacameter').select('*').where({ id }).first();

      if (!dt) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('daftarbacameter').where({ id }).del();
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
