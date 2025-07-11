/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('petugasbaca_plot_r', t => {
    t.increments('id');
    t.integer('petugas_id').notNullable().references('id').inTable('petugasbaca');
    t.integer('rayon_id').notNullable().references('id').inTable('rayon');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('petugasbaca_plot_r');
};
