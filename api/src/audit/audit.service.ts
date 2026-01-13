import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './audit.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog)
    private repo: Repository<AuditLog>
  ) {}

  log(userId: number, action: string, resource: string) {
    return this.repo.save({ userId, action, resource });
  }

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }
}