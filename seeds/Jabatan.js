/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = function (knex) {
  // Deletes ALL existing entries
  return knex('Jabatan').del()
    .then(function () {
      // Inserts seed entries
      return knex('Jabatan').insert([
        {
          id_jabatan: 1,
          nama_jabatan: 'Kepala Tata Usaha',
          status: 'A'
        },
        {
          id_jabatan: 2,
          nama_jabatan: 'Sekretaris Prodi',
          status: 'A'
        },
        {
          id_jabatan: 3,
          nama_jabatan: 'KA Prodi',
          status: 'A'
        }
      ]);
    });
};
