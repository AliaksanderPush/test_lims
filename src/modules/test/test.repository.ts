import { Injectable } from '@nestjs/common';
import { BaseRepository } from 'src/core/abstract/BaseRepository';
import { Test } from 'src/core/models';

@Injectable()
export class TestRepository extends BaseRepository<Test> {
  constructor() {
    super(Test);
  }
}
