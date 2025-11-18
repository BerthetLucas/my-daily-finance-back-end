import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Incomes {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  amount: number;

  @Column()
  type: string;
}
