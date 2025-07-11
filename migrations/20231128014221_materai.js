/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('kelainan', t => {
    t.increments('id');
    t.string('nama');
    t.string('keterangan');
    t.tinyint('is_taksir');
    t.dateTime('created_at').notNullable();
    t.dateTime('updated_at').notNullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('kelainan');
};
