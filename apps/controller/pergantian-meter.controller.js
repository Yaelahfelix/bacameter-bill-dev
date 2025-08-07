const db = require("../config/connection");

module.exports = class PergantianMeterController {
  static async getAll(req, res, next) {
    try {
      const query = req.query;
      const kelainan_id = query.kelainan_id;
      const periode = query.periode;
      const no_pelanggan = query.no_pelanggan;

      if (!periode) {
        return res.status(400).json({
          success: false,
          message: "Periode query is required",
        });
      }

      // Build where condition dynamically
      const whereCondition = { periode };
      if (kelainan_id) {
        whereCondition.kelainan_id = kelainan_id;
      }
      if (no_pelanggan) {
        whereCondition.no_pelanggan = no_pelanggan;
      }

      const data = await db("hasilbaca").select("*").where(whereCondition);

      return res.status(200).json({
        success: true,
        message: "Success get all data",
        data: data,
        query,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async getDetail(req, res, next) {
    try {
      const id = req.params.id;
      const data = await db("jalan").select("*").where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Success get detail",
        data: data,
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { nama, aktif } = req.body;

      await db("jalan").insert({ nama, aktif });

      return res.status(200).json({
        success: true,
        message: "Success create",
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const id = req.params.id;
      const { nama, aktif } = req.body;

      const data = await db("jalan").select("*").where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }

      await db("jalan").where({ id }).update({ nama, aktif });

      return res.status(200).json({
        success: true,
        message: "Success update",
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const id = req.params.id;

      const data = await db("jalan").select("*").where({ id }).first();

      if (!data) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }

      await db("jalan").where({ id }).del();

      return res.status(200).json({
        success: true,
        message: "Success delete",
      });
    } catch (error) {
      res.json(error.message);
      next(error);
    }
  }
};
