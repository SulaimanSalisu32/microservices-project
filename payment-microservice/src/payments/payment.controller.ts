/* eslint-disable @typescript-eslint/no-misused-promises */
import { Controller, Inject } from '@nestjs/common';
import { ClientProxy, EventPattern, Payload } from '@nestjs/microservices';
import { CreatePaymentDto } from './dto/CreatePayment.dto';
import { PaymentService } from './payment.service';

@Controller()
export class PaymentController {
  constructor(
    @Inject('NATS_SERVICE') private natsClient: ClientProxy,
    private paymentService: PaymentService,
  ) {}
  @EventPattern('createPayment') createPayment(
    @Payload() createPaymentDto: CreatePaymentDto,
  ) {
    console.log(createPaymentDto);
    const newPayment = this.paymentService.createPayment(createPaymentDto);
    if (newPayment) this.natsClient.emit('paymentCreated', newPayment);
  }
}
