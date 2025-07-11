/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('tarif', t => {
    t.increments('id');
    t.integer('golongan_id').notNullable().references('id').inTable('golongan');
    t.integer('min');
    t.integer('max');
    t.integer('harga');
    t.smallint('istetap');
    t.dateTime('created_at').defaultTo(knex.fn.now());
    t.dateTime('updated_at').defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('tarif');
};
