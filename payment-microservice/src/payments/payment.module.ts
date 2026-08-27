import { Module } from '@nestjs/common';
import { PaymentController } from './payment.controller';
import { NatsClientModule } from 'src/nats-client/nats-client.module';
import { PaymentService } from './payment.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from 'src/typeorm/entities/payment';
import { User } from 'src/typeorm/entities/User';

@Module({
  imports: [TypeOrmModule.forFeature([Payment, User]), NatsClientModule],
  controllers: [PaymentController],
  providers: [PaymentService],
})
export class PaymentModule {}
