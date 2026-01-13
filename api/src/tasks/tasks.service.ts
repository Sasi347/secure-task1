import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private repo: Repository<Task>
  ) {}

  create(data, user) {
    return this.repo.save({
      ...data,
      orgId: user.orgId,
      ownerId: user.userId,
    });
  }

  findAll(user) {
    return this.repo.find({
      where: { orgId: user.orgId },
    });
  }

  async update(id: number, data, user) {
    const task = await this.repo.findOneBy({ id });
    if (!task || task.orgId !== user.orgId) {
      throw new ForbiddenException();
    }
    return this.repo.update(id, data);
  }

  async remove(id: number, user) {
    const task = await this.repo.findOneBy({ id });
    if (!task || task.orgId !== user.orgId) {
      throw new ForbiddenException();
    }
    return this.repo.delete(id);
  }
}