'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('projects', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      companyName: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM(
          'created',
          'planned',
          'in_progress',
          'completed',
          'approved',
        ),
        defaultValue: 'created',
        allowNull: false,
      },
      startDate: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      endDate: {
        type: Sequelize.DATE,
        allowNull: true,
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

    await queryInterface.addIndex('projects', ['status'], {
      name: 'projects_status_idx',
    });

    await queryInterface.addIndex('projects', ['startDate'], {
      name: 'projects_startDate_idx',
    });

    await queryInterface.addIndex('projects', ['companyName'], {
      name: 'projects_companyName_idx',
    });
  },

  down: async (queryInterface) => {
    await queryInterface.removeIndex('projects', 'projects_status_idx');
    await queryInterface.removeIndex('projects', 'projects_startDate_idx');
    await queryInterface.removeIndex('projects', 'projects_companyName_idx');

    await queryInterface.dropTable('projects');
  },
};
