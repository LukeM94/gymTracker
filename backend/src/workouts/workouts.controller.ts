import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { WorkoutsService } from './workouts.service';
import { CreateWorkoutDto, UpdateWorkoutDto, AddSessionDto } from './dto/workout.dto';

@Controller('workouts')
export class WorkoutsController {
  constructor(private readonly workoutsService: WorkoutsService) {}

  @Post()
  create(@Body() createWorkoutDto: CreateWorkoutDto) {
    return this.workoutsService.create(createWorkoutDto);
  }

  @Get()
  findAll() {
    return this.workoutsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.workoutsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateWorkoutDto: UpdateWorkoutDto) {
    return this.workoutsService.update(id, updateWorkoutDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.workoutsService.remove(id);
  }

  @Post(':id/sessions')
  addSession(
    @Param('id') workoutId: string,
    @Body() sessionDto: AddSessionDto,
  ) {
    return this.workoutsService.addSession(workoutId, sessionDto);
  }

  @Delete(':id/sessions/:date')
  @HttpCode(HttpStatus.NO_CONTENT)
  removeSession(
    @Param('id') workoutId: string,
    @Param('date') date: string,
  ) {
    return this.workoutsService.removeSession(workoutId, date);
  }
}
