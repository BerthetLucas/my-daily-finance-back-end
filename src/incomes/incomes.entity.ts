import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { IncomesType } from '../incomes-type/incomes-type.entity';

@Entity()
export class Incomes {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  amount: number;

  @ManyToOne(() => IncomesType, (incomesType) => incomesType.incomes, {
    nullable: false,
  })
  @JoinColumn()
  incomeType: IncomesType;
}
