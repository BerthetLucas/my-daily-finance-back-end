import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IncomesType } from './incomes-type.entity';
import { Repository } from 'typeorm';

@Injectable()
export class IncomesTypeService {
  constructor(
    @InjectRepository(IncomesType)
    private incomesTypeRepository: Repository<IncomesType>,
  ) {}

  async findOne(id: number) {
    const incomesType = await this.incomesTypeRepository.findOne({
      where: { id },
      relations: ['incomes'],
    });
    if (!incomesType) {
      throw new NotFoundException('Incomes type not found');
    }
    return incomesType;
  }

  async findAll() {
    const incomesTypes = await this.incomesTypeRepository.find({
      relations: ['incomes'],
    });
    if (!incomesTypes) {
      throw new NotFoundException('Incomes types not found');
    }
    return incomesTypes;
  }

  async create(incomesType: IncomesType) {
    return this.incomesTypeRepository.save(incomesType);
  }

  async delete(id: number) {
    const result = await this.incomesTypeRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Incomes type not deleted');
    }
    return result;
  }
}
