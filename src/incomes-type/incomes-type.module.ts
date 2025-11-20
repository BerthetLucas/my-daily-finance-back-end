import { Module } from '@nestjs/common';
import { IncomesTypeService } from './incomes-type.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IncomesType } from './incomes-type.entity';
import { IncomesTypeController } from './incomes-type.controller';

@Module({
  imports: [TypeOrmModule.forFeature([IncomesType])],
  controllers: [IncomesTypeController],
  providers: [IncomesTypeService],
  exports: [IncomesTypeService],
})
export class IncomesTypeModule {}
