'use strict';
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkUpdate('users', { email_verified_at: new Date() }, { role: 'admin', email_verified_at: null });
  },
  async down() {},
};
