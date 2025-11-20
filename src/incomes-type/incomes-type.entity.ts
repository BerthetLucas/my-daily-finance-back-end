import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Incomes } from '../incomes/incomes.entity';

@Entity()
export class IncomesType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Incomes, (income) => income.incomeType)
  incomes: Incomes[];
}
