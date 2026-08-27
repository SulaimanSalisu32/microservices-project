import { Body, Controller, Inject, Post, Get, Param } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { createUserDto } from './dtos/CreateUser.dto';

@Controller('users')
export class UsersController {
  constructor(@Inject('NATS_SERVICE') private natsClient: ClientProxy) {}
  @Post()
  createUser(@Body() createUSerDto: createUserDto) {
    console.log(createUSerDto);
    return this.natsClient.send({ cmd: 'createUser' }, createUSerDto);
  }
  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.natsClient.send({ cmd: 'getUserById' }, { userId: id });
  }
}
