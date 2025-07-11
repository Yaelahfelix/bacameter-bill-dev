/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('petugasbaca', t => {
    t.increments('id');
    t.string('nama', 50).notNullable();
    t.string('alamat').notNullable();
    t.string('no_telp', 15).notNullable();
    t.string('username', 50).notNullable();
    t.string('password', 100).notNullable();
    t.tinyint('aktif');
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('petugasbaca')
};
