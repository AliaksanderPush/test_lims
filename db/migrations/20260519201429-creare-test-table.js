'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
            DO $$ BEGIN
                CREATE TYPE "enum_tests_status" AS ENUM ('started', 'completed', 'failed');
            EXCEPTION
                WHEN duplicate_object THEN null;
            END $$;
        `);

    await queryInterface.createTable('tests', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      status: {
        type: Sequelize.ENUM('started', 'completed', 'failed'),
        defaultValue: 'started',
      },
      testNumber: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      startDate: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      endDate: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      projectId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'projects',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
    });

    await queryInterface.addIndex('tests', ['status'], {
      name: 'tests_status_idx',
    });

    await queryInterface.addIndex('tests', ['testNumber'], {
      name: 'tests_testNumber_idx',
    });

    await queryInterface.addIndex('tests', ['startDate'], {
      name: 'tests_startDate_idx',
    });
  },

  down: async (queryInterface) => {
    await queryInterface.removeIndex('tests', 'tests_status_idx');
    await queryInterface.removeIndex('tests', 'tests_testNumber_idx');
    await queryInterface.removeIndex('tests', 'tests_startDate_idx');

    await queryInterface.dropTable('tests');

    await queryInterface.sequelize.query(`
            DROP TYPE IF EXISTS "enum_tests_status";
        `);
  },
};
