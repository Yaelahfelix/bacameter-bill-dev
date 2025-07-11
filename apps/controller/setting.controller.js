const db = require('../config/connection');

module.exports = class SettingController {
  static async getAll(req, res, next) {
    try {
      const data = await db('setting').select('*');
      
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
      const data = await db('setting').select('*').where({ id }).first();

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

  static async createSetting(req, res, next) {
    try {
      const { lokalpathftp, lokalfolderfoto, remotefolderfoto, virtualdirfoto, alamatwebinfo, flagstaticmap, folderbackup, bolehbc2step, bolehbcbarcode, bolehbclastdigit, bolehbcdatabase, strictbcbylatlong, strictbcgps, rutebyrayon } = req.body;

      await db('setting').insert({
        lokalpathftp, lokalfolderfoto, remotefolderfoto, virtualdirfoto,
        alamatwebinfo, flagstaticmap, folderbackup, bolehbc2step,
        bolehbcbarcode, bolehbclastdigit, bolehbcdatabase, strictbcbylatlong,
        strictbcgps, rutebyrayon
      }).catch((err) => {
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

  static async updateSetting(req, res, next) {
    try {
      const id = req.params.id;
      const { lokalpathftp, lokalfolderfoto, remotefolderfoto, virtualdirfoto, alamatwebinfo, flagstaticmap, folderbackup, bolehbc2step, bolehbcbarcode, bolehbclastdigit, bolehbcdatabase, strictbcbylatlong, strictbcgps, rutebyrayon } = req.body;
      
      const dt = await db('setting').select('*').where({ id }).first();
      if (dt == null) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('setting').where({ id }).update({
        lokalpathftp, lokalfolderfoto, remotefolderfoto, virtualdirfoto,
        alamatwebinfo, flagstaticmap, folderbackup, bolehbc2step,
        bolehbcbarcode, bolehbclastdigit, bolehbcdatabase, strictbcbylatlong,
        strictbcgps, rutebyrayon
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

      const dt = await db('setting').select('*').where({ id }).first();
      if (dt == null) {
        return res.status(404).json({
          success: false,
          message: "data not found"
        });
      }

      await db('setting').where({ id }).del();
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
