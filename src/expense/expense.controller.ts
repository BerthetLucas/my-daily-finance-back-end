import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { Expense } from './expense.entity';

@Controller('expense')
export class ExpenseController {
  constructor(private expenseService: ExpenseService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createExpense(@Body() expense: Expense) {
    const newExpense = await this.expenseService.create(expense);
    return {
      message: 'Expense created successfully',
      data: newExpense,
    };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAllExpenses() {
    const expenses = await this.expenseService.findAll();
    return {
      message: 'Expenses fetched successfully',
      data: expenses,
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getExpenseById(@Body('id') id: number) {
    const expense = await this.expenseService.findOne(id);
    return {
      message: 'Expense fetched successfully',
      data: expense,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteExpense(@Body('id') id: number) {
    await this.expenseService.delete(id);
    return {
      message: 'Expense deleted successfully',
    };
  }
}
