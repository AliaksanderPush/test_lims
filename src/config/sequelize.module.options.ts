import { SequelizeModuleAsyncOptions } from '@nestjs/sequelize/dist/interfaces/sequelize-options.interface';
import * as Models from '../core/models';

export default (): SequelizeModuleAsyncOptions => ({
  imports: [],
  inject: [],
  useFactory: () => ({
    dialect: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'root',
    database: 'limsDb',
    models: [...Object.values(Models)],
    sync: {
      alter: false,
    },
    autoLoadModels: false,
    logging: true,
    pool: {
      max: 5,
      min: 0,
      idle: 10000,
      acquire: 10000,
    },
  }),
});
