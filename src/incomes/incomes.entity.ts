import { IncomesType } from 'src/incomes-type/incomes.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Incomes {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  amount: number;

  @ManyToOne(() => IncomesType, (incomesType) => incomesType.incomes)
  incomesType: IncomesType;
}
