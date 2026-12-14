import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { TradeLicenseController } from './presentation/http/controllers/TradeLicenseController';
import { SubmitApplicationHandler } from './application/use-cases/trade-license/handlers/SubmitApplicationHandler';
import { TradeLicenseEntity } from './infrastructure/persistence/typeorm/entities/TradeLicenseEntity';
import { TypeOrmTradeLicenseRepository } from './infrastructure/persistence/typeorm/repositories/TypeOrmTradeLicenseRepository';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'mysecretpassword',
      database: 'postgres',
      entities: [TradeLicenseEntity],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([TradeLicenseEntity]),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
  ],
  controllers: [TradeLicenseController],
  providers: [
    SubmitApplicationHandler,
    {
      provide: 'ITradeLicenseRepository',
      useClass: TypeOrmTradeLicenseRepository
    }
  ],
})
export class AppModule { }
