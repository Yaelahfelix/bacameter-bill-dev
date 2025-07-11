/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('golongan', t => {
    t.increments('id');
    t.string('kode_golongan');
    t.string('nama');
    t.string('kode_akun');
    t.integer('administrasi');
    t.integer('pemeliharaan');
    t.integer('denda1');
    t.smallint('persendenda1');
    t.integer('denda2');
    t.integer('denda3');
    t.smallint('minpakai');
    t.tinyint('idsktarif').notNullable().references('id').inTable('sktarif');
    t.integer('retribusi');
    t.integer('pelayanan');
    t.dateTime('created_at').defaultTo(knex.fn.now());
    t.dateTime('updated_at').defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('golongan');
};
