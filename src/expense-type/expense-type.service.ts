import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ExpenseType } from './expense-type.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ExpenseTypeService {
  constructor(
    @InjectRepository(ExpenseType)
    private expenseTypeRepository: Repository<ExpenseType>,
  ) {}

  async findAll() {
    const expenseTypes = await this.expenseTypeRepository.find();
    if (!expenseTypes) {
      throw new NotFoundException('Expense types not found');
    }
    return expenseTypes;
  }

  async findOne(id: number) {
    const expenseType = await this.expenseTypeRepository.findOneBy({ id });
    if (!expenseType) {
      throw new NotFoundException('Expense type not found');
    }
    return expenseType;
  }

  async create(expenseType: ExpenseType) {
    const newExpenseType = await this.expenseTypeRepository.save(expenseType);
    return newExpenseType;
  }

  async delete(id: number) {
    const result = await this.expenseTypeRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Expense type not deleted');
    }
    return {
      message: 'Expense type deleted successfully',
    };
  }
}
