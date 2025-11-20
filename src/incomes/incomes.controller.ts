import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { IncomesService } from './incomes.service';
import { Incomes } from './incomes.entity';

@Controller('incomes')
export class IncomesController {
  constructor(private incomesService: IncomesService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    const incomes = await this.incomesService.findAll();
    return {
      message: 'Incomes fetched successfully',
      data: incomes,
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: number) {
    const income = await this.incomesService.findOne(id);
    return {
      message: 'Income fetched successfully',
      data: income,
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() income: Incomes) {
    const newIncome = await this.incomesService.create(income);
    return {
      message: 'Income created successfully',
      data: newIncome,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: number) {
    await this.incomesService.delete(id);
  }
}
