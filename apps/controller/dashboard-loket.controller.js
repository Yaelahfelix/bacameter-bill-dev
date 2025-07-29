const mysql = require("mysql2/promise");
const db = require("../config/connection");
const moment = require("moment");

const getCurrentPeriod = () => {
  return moment().format("YYYYMM");
};

module.exports = class DashboardDRD {
  static async getAll(req, res, next) {
    try {
      const [drd] = await db.raw(
        `select sum(sudahbaca) as sudahbaca,sum(if(sudahbaca,totalrekening,0)) as jumlahdrd,sum(if(sudahbaca,0,1)) as belumbaca,petugas_plot  from hasilbaca 
where periode=? group by petugas_id_plot`,
        [getCurrentPeriod()]
      );

      const totals = {
        sudahbaca: drd.reduce(
          (acc, curr) => acc + Number(curr.sudahbaca || 0),
          0
        ),
        belumbaca: drd.reduce(
          (acc, curr) => acc + Number(curr.belumbaca || 0),
          0
        ),
        jumlahdrd: drd.reduce(
          (acc, curr) => acc + Number(curr.jumlahdrd || 0),
          0
        ),
      };

      return res.status(200).json({
        success: true,
        message: "Success get DRD data",
        data: drd,
        total: totals,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    } finally {
      // Close database connection
      if (db) {
        await db.end();
      }
    }
  }
};
