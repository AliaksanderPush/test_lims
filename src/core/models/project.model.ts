import {
  AutoIncrement,
  Column,
  DataType,
  Default,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { ProjectStatus } from 'src/utils/enums/project-status.enum';
import { Test } from './test.model';

@Table({ tableName: 'projects' })
export class Project extends Model<Project> {
  @AutoIncrement
  @PrimaryKey
  @Column
  id: number;

  @Column
  companyName: string;

  @Default(ProjectStatus.CREATED)
  @Column({ type: DataType.ENUM(...Object.values(ProjectStatus)) })
  status: ProjectStatus;

  @Column({ type: DataType.DATE })
  startDate: Date;

  @Column({ type: DataType.DATE })
  endDate: Date;

  @HasMany(() => Test)
  tests: Test[];
}
