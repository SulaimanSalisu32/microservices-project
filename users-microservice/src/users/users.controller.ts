/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { createUserDto } from './CreateUser.dto';
import { userService } from './users.service';

@Controller()
export class UsersMicroserviceController {
  constructor(private userService: userService) {}
  @MessagePattern({ cmd: 'createUser' })
  createUser(@Payload() data: createUserDto) {
    return this.userService.createUser(data);
  }
  @MessagePattern({ cmd: 'getUserById' })
  getUserById(@Payload() data) {
    const { userId } = data;
    return this.userService.getUserById(userId);
  }
  @EventPattern('paymentCreated')
  paymentCreated(@Payload() data: any) {
    console.log(data);
  }
}
