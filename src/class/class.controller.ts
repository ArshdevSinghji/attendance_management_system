import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ClassService } from './class.service';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';

@Controller('class')
export class ClassController {
  constructor(private readonly classService: ClassService) {}

  @Get()
  async getClass(
    @Query('classId') classId?: number,
    @Query('limit') limit?: number,
    @Query('page') page?: number,
  ) {
    return await this.classService.getClass(classId, limit, page);
  }

  @Post()
  async create(@Body() createClassDto: CreateClassDto) {
    return await this.classService.createClass(createClassDto);
  }

  @Patch(':classId')
  async updateClass(
    @Param('classId') classId: string,
    @Body() updateClass: UpdateClassDto,
  ) {
    return await this.classService.updateClass(+classId, updateClass);
  }
}
