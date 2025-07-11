const bcrypt = require('bcrypt');
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = function (knex) {
  // Deletes ALL existing entries
  return knex('Petugas').del()
    .then(function () {
      // Inserts seed entries
      return knex('Petugas').insert([
        {
          id_petugas: 1,
          id_jabatan: 1,
          nama_petugas: 'Ahmad Hudawi',
          alamat: "Paiton Probolinggo",
          no_hp: "089223123127",
          gender: "L",
          username: "hudawi123",
          password: bcrypt.hashSync('hudawi123', 10)
        },
        {
          id_petugas: 2,
          id_jabatan: 2,
          nama_petugas: "Wali Ja'far Shodiq",
          alamat: "Paiton Probolinggo",
          no_hp: "082223123870",
          gender: "L",
          username: "wali123",
          password: bcrypt.hashSync('wali123', 10)
        },
      ]);
    });
};
