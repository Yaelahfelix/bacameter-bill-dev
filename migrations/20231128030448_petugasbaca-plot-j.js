/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('petugasbaca_plot_j', t => {
    t.increments('id');
    t.integer('petugas_id').notNullable().references('id').inTable('petugasbaca');
    t.integer('jalan_id').notNullable().references('id').inTable('jalan');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('petugasbaca_plot_j');
};
