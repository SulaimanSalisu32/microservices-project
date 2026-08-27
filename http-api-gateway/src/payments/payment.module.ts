import { Module } from '@nestjs/common';

import { NatsClientModule } from 'src/nats-client/nats-client.module';
import { PaymentMicroserviceController } from './payment.controller';

@Module({
  imports: [NatsClientModule],
  controllers: [PaymentMicroserviceController],
  providers: [],
})
export class PaymentModule {}
