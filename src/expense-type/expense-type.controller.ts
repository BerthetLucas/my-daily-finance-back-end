import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { ExpenseTypeService } from './expense-type.service';
import { ExpenseType } from './expense-type.entity';

@Controller('expense-type')
export class ExpenseTypeController {
  constructor(private expenseTypeService: ExpenseTypeService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    const expenseTypes = await this.expenseTypeService.findAll();
    return {
      message: 'Expense types fetched successfully',
      data: expenseTypes,
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: number) {
    const expenseType = await this.expenseTypeService.findOne(id);
    return {
      message: 'Expense type fetched successfully',
      data: expenseType,
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() expenseType: ExpenseType) {
    const newExpenseType = await this.expenseTypeService.create(expenseType);
    return {
      message: 'Expense type created successfully',
      data: newExpenseType,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: number) {
    await this.expenseTypeService.delete(id);
    return {
      message: 'Expense type deleted successfully',
    };
  }
}
