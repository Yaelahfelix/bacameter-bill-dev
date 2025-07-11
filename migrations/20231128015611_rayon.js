/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('rayon', t => {
    t.increments('id');
    t.integer('wilayah_id').notNullable().references('id').inTable('wilayah');
    t.string('kode_rayon');
    t.string('nama');
    t.tinyint('aktif');
    t.dateTime('created_at').defaultTo(knex.fn.now());
    t.dateTime('updated_at').defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('rayon');
};
