import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { Test } from 'src/core/models';
import { TestService } from './test.service';
import { CreateTestDto } from './dto/create-test.dto';
import { TestStatus } from 'src/utils/enums/test-status.enum';
import { ResponseMessageDto } from 'src/utils/dto/response-message.dto';

@Controller('tests')
export class TestController {
  constructor(private readonly testService: TestService) {}

  // for testing purposes only
  @Post('/:projectId')
  createTest(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Body() dto: CreateTestDto,
  ): Promise<Test> {
    return this.testService.createTest(projectId, dto);
  }

  @Get()
  getAllTests(): Promise<Test[]> {
    return this.testService.findAllTests();
  }

  @Post('/:id/start')
  startTest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseMessageDto> {
    return this.testService.updateTestStatus(id, TestStatus.STARTED);
  }

  @Post('/:id/complete')
  completeTest(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseMessageDto> {
    return this.testService.updateTestStatus(id, TestStatus.COMPLETED);
  }
}
