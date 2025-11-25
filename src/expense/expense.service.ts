import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Expense } from './expense.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ExpenseService {
  constructor(
    @InjectRepository(Expense) private expenseRepository: Repository<Expense>,
  ) {}

  async findAll() {
    const expenses = await this.expenseRepository.find({
      relations: ['expenseType'],
    });
    if (!expenses) {
      throw new NotFoundException('No expenses found');
    }
    return expenses;
  }

  async findOne(id: number) {
    const expense = await this.expenseRepository.findOne({
      where: { id },
      relations: ['expenseType'],
    });
    if (!expense) {
      throw new NotFoundException('Expense not found');
    }
    return expense;
  }

  create(expense: Expense) {
    return this.expenseRepository.save(expense);
  }

  async delete(id: number) {
    const result = await this.expenseRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Expense not deleted');
    }
    return result;
  }

  async update(id: number, expense: Expense) {
    const existingExpense = await this.expenseRepository.findOneBy({ id });
    if (!existingExpense) {
      throw new NotFoundException('Expense not found');
    }
    const updatedExpense = Object.assign(existingExpense, expense);
    return this.expenseRepository.save(updatedExpense);
  }
}
