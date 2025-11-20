import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Incomes } from './incomes.entity';
import { Repository } from 'typeorm';

@Injectable()
export class IncomesService {
  constructor(
    @InjectRepository(Incomes) private incomesRepository: Repository<Incomes>,
  ) {}

  async findOne(id: number) {
    const income = await this.incomesRepository.findOne({
      where: { id },
      relations: ['incomeType'],
    });
    if (!income) {
      throw new NotFoundException('Income not found');
    }
    return income;
  }

  async findAll() {
    const incomes = await this.incomesRepository.find({
      relations: ['incomeType'],
    });
    if (!incomes) {
      throw new NotFoundException('Incomes not found');
    }
    return incomes;
  }

  create(income: Incomes) {
    return this.incomesRepository.save(income);
  }

  async delete(id: number) {
    const result = await this.incomesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Income not deleted');
    }
    return result;
  }
}
