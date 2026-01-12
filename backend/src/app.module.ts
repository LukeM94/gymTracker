import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WorkoutsModule } from './workouts/workouts.module';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/gymtracker'),
    WorkoutsModule,
  ],
})
export class AppModule {}
