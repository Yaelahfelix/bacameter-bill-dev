/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('kelurahan', t => {
    t.increments('id');
    t.integer('kec_id').notNullable().references('id').inTable('kecamatan');
    t.string('nama');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('kelurahan');
};
