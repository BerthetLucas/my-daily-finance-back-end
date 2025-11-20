import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class IncomesType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;
}
