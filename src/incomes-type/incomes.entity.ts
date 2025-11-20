import { Incomes } from 'src/incomes/incomes.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class IncomesType {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToMany(() => Incomes, (income) => income.incomesType)
  incomes: Incomes[];

  @Column()
  name: string;
}
