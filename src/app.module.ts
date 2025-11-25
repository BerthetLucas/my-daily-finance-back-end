import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IncomesModule } from './incomes/incomes.module';
import { Incomes } from './incomes/incomes.entity';
import { IncomesTypeModule } from './incomes-type/incomes-type.module';
import { IncomesType } from './incomes-type/incomes-type.entity';
import { ExpenseTypeModule } from './expense-type/expense-type.module';
import { ExpenseType } from './expense-type/expense-type.entity';
import { ExpenseModule } from './expense/expense.module';
import { Expense } from './expense/expense.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 8889,
      username: 'root',
      password: 'root',
      database: 'mydailyfinance',
      entities: [Incomes, IncomesType, ExpenseType, Expense],
      synchronize: true,
    }),
    IncomesModule,
    IncomesTypeModule,
    ExpenseTypeModule,
    ExpenseModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
