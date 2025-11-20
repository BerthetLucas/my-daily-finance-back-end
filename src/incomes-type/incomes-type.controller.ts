import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Body,
  Delete,
  Param,
} from '@nestjs/common';
import { IncomesTypeService } from './incomes-type.service';
import { IncomesType } from './incomes-type.entity';

@Controller('incomes-type')
export class IncomesTypeController {
  constructor(private incomesTypeService: IncomesTypeService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    const incomesTypes = await this.incomesTypeService.findAll();
    return {
      message: 'Incomes types fetched successfully',
      data: incomesTypes,
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: number) {
    const incomesType = await this.incomesTypeService.findOne(id);
    return {
      message: 'Incomes type fetched successfully',
      data: incomesType,
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() incomesType: IncomesType) {
    const newIncomesType = await this.incomesTypeService.create(incomesType);
    return {
      message: 'Incomes type created successfully',
      data: newIncomesType,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: number) {
    await this.incomesTypeService.delete(id);
    return {
      message: 'Incomes type deleted successfully',
    };
  }
}
