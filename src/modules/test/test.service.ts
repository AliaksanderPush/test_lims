import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from 'node_modules/@nestjs/common';
import { Test } from 'src/core/models';
import { TestRepository } from './test.repository';
import { CreateTestDto } from './dto/create-test.dto';
import { TestStatus } from 'src/utils/enums/test-status.enum';
import { ResponseMessageDto } from 'src/utils/dto/response-message.dto';
import { ProjectService } from '../project/project.service';

@Injectable()
export class TestService {
  constructor(
    private readonly testRepository: TestRepository,
    private readonly projectService: ProjectService,
  ) {}

  async createTest(projectId: number, dto: CreateTestDto): Promise<Test> {
    await this.projectService.findProjectById(projectId);
    return await this.testRepository.create({
      projectId,
      ...dto,
    });
  }
  async updateTestStatus(
    id: number,
    status: TestStatus,
  ): Promise<ResponseMessageDto> {
    const test = await this.findTestById(id);

    if (test.status === TestStatus.COMPLETED) {
      throw new BadRequestException('Test already completed');
    }

    test.status = status;
    test.save({ fields: ['status'] });

    return new ResponseMessageDto('Test status updated', true);
  }

  async findAllTests(): Promise<Test[]> {
    return await this.testRepository.findAllByOptions();
  }

  async findTestById(id: number): Promise<Test> {
    const test = await this.testRepository.findById(id);
    if (!test) {
      throw new NotFoundException('Test not found');
    }
    return test;
  }
}
