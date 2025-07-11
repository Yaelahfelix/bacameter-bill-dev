const db = require('../config/connection');
const bcrypt = require('bcrypt');

const getAll = async (req, res) => {
  try {
    await db.select()
      .from('petugasbaca')
      .then((result) => {
        return res.status(200).json({
          success: true,
          message: 'success get all data',
          data: result
        })
      })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

const getById = async (req, res) => {
  try {
    const id = req.params.id;

    await db('petugasbaca')
      .then((result) => {
        if (result.length === 0) {
          return res.status(404).json({
            success: false,
            message: `Petugas dengan id ${id} tidak ditemukan`
          });
        } else {
          return res.json({
            success: true,
            message: 'success get details petugas',
            data: result.map(d => {
              return {
                id: d.id,
                nama: d.nama,
                alamat: d.alamat,
                no_telp: d.no_telp,
                username: d.username
              }
            })[0]
          })
        }
      })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

const create = async (req, res) => {
  try {
    const { nama, alamat, no_telp, username, password } = req.body;
    const pass = bcrypt.hashSync(password, 10);

    await db('petugasbaca')
      .insert({ nama, alamat, no_telp, username, password: pass })
      .then(() => {
        return res.status(201).json({
          success: true,
          message: "success add data petugas "
        })
      })
      .catch((error) => {
        return res.status(400).json({
          success: false,
          message: error.message
        })
      })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

const update = async (req, res) => {
  try {
    const id = req.params.id;
    const { nama_petugas, id_jabatan, username, no_hp, gender, alamat, password } = req.body;

    const data = await db
      .select()
      .from('Petugas')
      .where({ id_petugas: id })

    if (data.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'data not found'
      });
    } else {
      const pass = bcrypt.hashSync(password, 10);
      db('Petugas')
        .where({ id_petugas: id })
        .update({
          nama_petugas: nama_petugas.length === 0 ? data[0].nama_petugas : nama_petugas,
          id_jabatan: id_jabatan.length === 0 ? data[0].id_jabatan : id_jabatan,
          username: username.length === 0 ? data[0].username : username,
          no_hp: no_hp.length === 0 ? data[0].no_hp : no_hp,
          gender: gender.length === 0 ? data[0].gender : gender,
          alamat: alamat.length === 0 ? data[0].alamat : alamat,
          password: password.length === 0 ? data[0].password : pass
        })
        .then(() => {
          return res.json({
            success: true,
            message: 'success update petugas'
          })
        })
        .catch((error) => {
          return res.status(400).json({
            success: false,
            message: error.message
          })
        })
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

const destroy = async (req, res) => {
  try {
    const id = req.params.id;

    const data = await db
      .select()
      .from('Petugas')
      .where({ id_petugas: id })

    if (data.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'data not found'
      })
    } else {
      db('Petugas')
        .where({ id_petugas: id })
        .del()
        .then(dt => {
          return res.json({
            success: true,
            message: 'petugas successfully deleted'
          })
        })
        .catch(error => {
          return res.status(400).json({
            success: false,
            message: error.message
          })
        })
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  destroy
}