import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import { IncomesService } from './incomes.service';
import { Incomes } from './incomes.entity';

@Controller('incomes')
export class IncomesController {
  constructor(private incomesService: IncomesService) {}

  @Get()
  async findAll() {
    const incomes = await this.incomesService.findAll();
    return (
      HttpStatus.OK,
      {
        message: 'Incomes fetched successfully',
        data: incomes,
      }
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    const income = await this.incomesService.findOne(id);
    return (
      HttpStatus.OK,
      {
        message: 'Income fetched successfully',
        data: income,
      }
    );
  }

  @Post()
  async create(@Body() income: Incomes) {
    const newIncome = await this.incomesService.create(income);
    return (
      HttpStatus.CREATED,
      {
        message: 'Income created successfully',
        data: newIncome,
      }
    );
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    await this.incomesService.delete(id);
    return {
      statusCode: HttpStatus.NO_CONTENT,
      message: 'Income deleted successfully',
    };
  }
}
