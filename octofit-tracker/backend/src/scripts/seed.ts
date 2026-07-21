import mongoose from 'mongoose';
import { ActivityModel, LeaderboardModel, TeamModel, UserModel, WorkoutModel } from '../models';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');

    await Promise.all([
      UserModel.deleteMany({}),
      TeamModel.deleteMany({}),
      ActivityModel.deleteMany({}),
      LeaderboardModel.deleteMany({}),
      WorkoutModel.deleteMany({}),
    ]);

    const users = await UserModel.insertMany([
      { name: 'Ava Chen', email: 'ava@example.com', role: 'admin' },
      { name: 'Marcus Lee', email: 'marcus@example.com', role: 'member' },
      { name: 'Nia Patel', email: 'nia@example.com', role: 'coach' },
    ]);

    const teams = await TeamModel.insertMany([
      { name: 'Rocket Squad', members: 4, captain: users[0].name },
      { name: 'Velocity Crew', members: 5, captain: users[1].name },
    ]);

    const activities = await ActivityModel.insertMany([
      { type: 'run', duration: 30, user: users[0].name, date: '2026-07-21' },
      { type: 'cycling', duration: 45, user: users[1].name, date: '2026-07-20' },
      { type: 'yoga', duration: 20, user: users[2].name, date: '2026-07-19' },
    ]);

    const leaderboard = await LeaderboardModel.insertMany([
      { name: users[0].name, points: 320, streak: 7 },
      { name: users[1].name, points: 280, streak: 4 },
      { name: users[2].name, points: 250, streak: 5 },
    ]);

    const workouts = await WorkoutModel.insertMany([
      { title: 'Morning Cardio', duration: 25, difficulty: 'easy' },
      { title: 'Strength Builder', duration: 40, difficulty: 'medium' },
      { title: 'HIIT Circuit', duration: 30, difficulty: 'hard' },
    ]);

    console.log('Seeded users, teams, activities, leaderboard, and workouts');
    console.log({ users, teams, activities, leaderboard, workouts });

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
