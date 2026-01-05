import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Auth } from './entities/auth.entity';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { SmsModule } from '../sms/sms.module'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Auth]),
    SmsModule,
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
