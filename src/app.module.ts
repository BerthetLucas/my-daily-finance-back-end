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

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 8889,
      username: 'root',
      password: 'root',
      database: 'mydailyfinance',
      entities: [Incomes, IncomesType, ExpenseType],
      synchronize: true,
    }),
    IncomesModule,
    IncomesTypeModule,
    ExpenseTypeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
