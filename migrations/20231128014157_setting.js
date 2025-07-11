/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.schema.createTable('setting', t => {
    t.increments('id');
    t.string('lokalpathftp');
    t.string('lokalfolderfoto');
    t.string('remotefolderfoto');
    t.string('virtualdirfoto');
    t.string('alamatwebinfo');
    t.string('flagstaticmap');
    t.string('folderbackup');
    t.tinyint('bolehbc2step');
    t.tinyint('bolehbcbarcode');
    t.tinyint('bolehbclastdigit');
    t.tinyint('bolehbcdatabase');
    t.tinyint('strictbcbylatlong');
    t.tinyint('strictbcgps');
    t.tinyint('rutebyrayon');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.schema.dropTable('setting');
};
