import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('tasks')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TasksController {
  constructor(private service: TasksService) {}

  @Post()
  @Roles('OWNER', 'ADMIN')
  create(@Body() body, @Req() req) {
    return this.service.create(body, req.user);
  }

  @Get()
  findAll(@Req() req) {
    return this.service.findAll(req.user);
  }

  @Put(':id')
  @Roles('OWNER', 'ADMIN')
  update(@Param('id') id, @Body() body, @Req() req) {
    return this.service.update(Number(id), body, req.user);
  }

  @Delete(':id')
  @Roles('OWNER')
  remove(@Param('id') id, @Req() req) {
    return this.service.remove(Number(id), req.user);
  }
}