const db = require("../config/connection");
const bcrypt = require("bcrypt");
const md5 = require("md5");
const jwt = require("jsonwebtoken");
const { log } = require("console");
const { JWT_SECRET_KEY } = process.env;

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const petugas = await db.raw(
      `
        SELECT id, nama, alamat, aktif, password
        FROM petugasbaca
        WHERE username = :username AND password = MD5(:password)
        LIMIT 1
      `,
      { username, password }
    );

    // return res.status(200).json({
    //   petugas,
    // });
    if (!petugas) {
      return res.status(404).json({
        success: false,
        message: "Petugas not found",
      });
    } else {
      const data = {
        id: petugas[0][0].id,
        nama: petugas[0][0].nama,
        alamat: petugas[0][0].alamat,
        aktif: petugas[0][0].aktif,
      };

      let token = jwt.sign(data, JWT_SECRET_KEY);

      return res.status(200).json({
        token: `Bearer ${token}`,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  login,
};
