import { Injectable } from '@nestjs/common';
import { BaseRepository } from 'src/core/abstract/BaseRepository';
import { Project } from 'src/core/models';

@Injectable()
export class ProjectRepository extends BaseRepository<Project> {
  constructor() {
    super(Project);
  }
}
