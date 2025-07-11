/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('dumbacameters', t => {
    t.increments('id');
    t.bigInteger('pelanggan_id');
    t.string('periode_baca');
    t.string('no_pelanggan');
    t.string('nama');
    t.string('alamat');
    t.bigInteger('golongan_id');
    t.integer('stan_ini');
    t.integer('stan_lalu');
    t.integer('pemakaian');
    t.string('kelainan');
    t.integer('pakai_1bln_lalu');
    t.integer('pakai_2bln_lalu');
    t.integer('pakai_3bln_lalu');
    t.string('foto1');
    t.string('foto2');
    t.string('foto3');
    t.bigInteger('pembaca_id');
    t.string('longlat');
    t.dateTime('tgl_baca');
    t.dateTime('tgl_upload');
    t.tinyint('dikirim');
    t.tinyint('sudah_baca');
    t.integer('estimasi');
    t.integer('urut_baca');
    t.string('ket_edit');
    t.string('memo');
    t.bigInteger('unit_id');
    t.bigInteger('rayon_id');
    t.bigInteger('jalan_id');
    t.string('video');
    t.bigInteger('tarif_id');
    t.dateTime('verified_at');
    t.tinyint('request_baca_ulang');
    t.string('verified_by');
    t.string('kelainan_1bln_lalu');
    t.string('kelainan_2bln_lalu');
    t.string('kelainan_3bln_lalu');
    t.integer('stan_angkat');
    t.integer('stan_1bln_lalu');
    t.integer('stan_2bln_lalu');
    t.integer('stan_3bln_lalu');
    t.bigInteger('diameter_id');
    t.string('nama_jalan');
    t.string('nama_rayon');
    t.string('nama_unit');
    t.string('kode_golongan');
    t.string('nama_diameter');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('dumbacameters');
};
