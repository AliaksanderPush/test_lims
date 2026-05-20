import { Module } from '@nestjs/common';
import sequelizeModuleOptions from './config/sequelize.module.options';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProjectModule } from './modules/project/project.module';
import { TestModule } from './modules/test/test.module';

@Module({
  imports: [
    SequelizeModule.forRootAsync(sequelizeModuleOptions()),
    ProjectModule,
    TestModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
