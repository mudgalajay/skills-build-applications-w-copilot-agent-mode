"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const models_1 = require("../models");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            models_1.UserModel.deleteMany({}),
            models_1.TeamModel.deleteMany({}),
            models_1.ActivityModel.deleteMany({}),
            models_1.LeaderboardModel.deleteMany({}),
            models_1.WorkoutModel.deleteMany({}),
        ]);
        const users = await models_1.UserModel.insertMany([
            { name: 'Ava Chen', email: 'ava@example.com', role: 'admin' },
            { name: 'Marcus Lee', email: 'marcus@example.com', role: 'member' },
            { name: 'Nia Patel', email: 'nia@example.com', role: 'coach' },
        ]);
        const teams = await models_1.TeamModel.insertMany([
            { name: 'Rocket Squad', members: 4, captain: users[0].name },
            { name: 'Velocity Crew', members: 5, captain: users[1].name },
        ]);
        const activities = await models_1.ActivityModel.insertMany([
            { type: 'run', duration: 30, user: users[0].name, date: '2026-07-21' },
            { type: 'cycling', duration: 45, user: users[1].name, date: '2026-07-20' },
            { type: 'yoga', duration: 20, user: users[2].name, date: '2026-07-19' },
        ]);
        const leaderboard = await models_1.LeaderboardModel.insertMany([
            { name: users[0].name, points: 320, streak: 7 },
            { name: users[1].name, points: 280, streak: 4 },
            { name: users[2].name, points: 250, streak: 5 },
        ]);
        const workouts = await models_1.WorkoutModel.insertMany([
            { title: 'Morning Cardio', duration: 25, difficulty: 'easy' },
            { title: 'Strength Builder', duration: 40, difficulty: 'medium' },
            { title: 'HIIT Circuit', duration: 30, difficulty: 'hard' },
        ]);
        console.log('Seeded users, teams, activities, leaderboard, and workouts');
        console.log({ users, teams, activities, leaderboard, workouts });
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
