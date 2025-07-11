/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('daftarbacameter', t => {
    t.increments('id');
    t.string('tahunbln', 6).defaultTo(null);
    t.string('namabulan', 25).defaultTo(null);
    t.integer('jumpelanggan').defaultTo(0);
    t.integer('sudahbaca').defaultTo(0);
    t.integer('belumbaca').defaultTo(0);
    t.integer('jumpakai').defaultTo(0);
    t.integer('totalrekening').defaultTo(0);
    t.integer('totalkelainan').defaultTo(0)
    t.integer('totaltaksir').defaultTo(0);
    t.integer('totaladafotorumah').defaultTo(0);
    t.dateTime('tanggaldibuat');
    t.string('aktif', 1);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('daftarbacameter');
};
