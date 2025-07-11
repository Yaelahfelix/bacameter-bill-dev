/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('userakses', t => {
    t.increments('id');
    t.string('nama');
    t.string('alamat');
    t.date('tgllahir');
    t.string('telpon');
    t.date('mulaikerja');
    t.string('foto');
    t.integer('idjabatan');
    t.string('namauser');
    t.string('passworduser');
    t.string('keterangan');
    t.string('aktif', 1);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('userakses');
};
