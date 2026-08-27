import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { createUserDto } from './CreateUser.dto';
import { User } from './typeorm/entities/User';

@Injectable()
export class userService {
  constructor(
    @InjectRepository(User) private usersReprository: Repository<User>,
  ) {}
  createUser(createUserDto: createUserDto) {
    const newUser = this.usersReprository.create(createUserDto);
    return this.usersReprository.save(newUser);
  }
  getUserById(userId: string) {
    return this.usersReprository.findOne({
      where: { id: userId },
      relations: { payments: true },
    });
  }
}
