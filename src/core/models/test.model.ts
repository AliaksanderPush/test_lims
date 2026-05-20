import {
  AutoIncrement,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { TestStatus } from 'src/utils/enums/test-status.enum';
import { Project } from './project.model';

@Table({ tableName: 'tests', timestamps: true })
export class Test extends Model<Test> {
  @AutoIncrement
  @PrimaryKey
  @Column
  id: number;

  @Default(TestStatus.STARTED)
  @Column({ type: DataType.ENUM(...Object.values(TestStatus)) })
  status: TestStatus;

  @Column
  testNumber: string;

  @Default(DataType.NOW)
  @Column({ type: DataType.DATE })
  startDate: Date;

  @Column({ type: DataType.DATE })
  endDate: Date;

  @ForeignKey(() => Project)
  @Column({ type: DataType.INTEGER, allowNull: true })
  projectId: number;

  @BelongsTo(() => Project, { onDelete: 'CASCADE' })
  project: Project;
}
