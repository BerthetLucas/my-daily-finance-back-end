import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ExpenseType } from '../expense-type/expense-type.entity';
import { JoinColumn } from 'typeorm';

@Entity()
export class Expense {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  amount: number;

  @ManyToOne(() => ExpenseType, (expenseType) => expenseType.id, {
    nullable: false,
  })
  @JoinColumn()
  expenseType: ExpenseType;
}
