import { Module } from '@nestjs/common';
import { TestService } from './test.service';
import { TestRepository } from './test.repository';
import { TestController } from './test.controller';
import { ProjectModule } from '../project/project.module';

@Module({
  imports: [ProjectModule],
  controllers: [TestController],
  providers: [TestRepository, TestService],
  exports: [TestService],
})
export class TestModule {}
