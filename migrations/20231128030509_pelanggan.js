/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('pelanggan', t => {
    t.increments('id');
    t.tinyint('status');
    t.string('no_pelanggan');
    t.string('no_lama');
    t.string('no_kartu');
    t.string('nama');
    t.string('alamat');
    t.string('tmp_lahir');
    t.date('tgl_lahir');
    t.string('no_ktp');
    t.string('no_kk');
    t.string('no_telp');
    t.string('no_hp');
    t.string('email');
    t.string('pekerjaan');
    t.integer('jumlah_penghuni');
    t.string('jenis_bangunan');
    t.string('kepemilikan');
    t.string('nama_pemilik');
    t.integer('merek_id').references('id').inTable('merek_meters').defaultTo(null);
    t.string('no_meter');
    t.integer('golongan_id').notNullable().references('id').inTable('golongans');
    t.integer('wilayah_id').notNullable().references('id').inTable('wilayahs');
    t.integer('rayon_id').notNullable().references('id').inTable('rayons');
    t.integer('jalan_id').notNullable().references('id').inTable('jalans');
    t.integer('diameter_id').notNullable().references('id').inTable('diameters');
    t.integer('kec_id').notNullable().references('id').inTable('kecamatans');
    t.integer('kel_id').notNullable().references('id').inTable('kelurahans');
    t.string('latitude');
    t.string('longitude');
    t.date('tgl_pasif');
    t.date('tgl_pasang');
    t.date('tgl_aktif');
    t.tinyint('mbr');
    t.integer('urutanbaca');
    t.dateTime('created_at').defaultTo(knex.fn.now());
    t.dateTime('updated_at').defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('pelanggan');
};
