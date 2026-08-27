import { Module } from '@nestjs/common';
import { UsersMicroserviceController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './typeorm/entities/User';
import { userService } from './users.service';
import { Payment } from './typeorm/entities/payment';

@Module({
  imports: [TypeOrmModule.forFeature([User, Payment])],
  controllers: [UsersMicroserviceController],
  providers: [userService],
})
export class UsersModule {}
