import { Body, Controller, Post } from '@nestjs/common';
import { ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { Project } from 'src/core/models';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Post()
  async createAppointment(@Body() dto: CreateProjectDto): Promise<Project> {
    return this.projectService.createProject(dto);
  }
}
