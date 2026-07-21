import mongoose, { Schema, model, Model } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  role: string;
}

export interface ITeam {
  name: string;
  members: number;
  captain: string;
}

export interface IActivity {
  type: string;
  duration: number;
  user: string;
  date: string;
}

export interface ILeaderboardEntry {
  name: string;
  points: number;
  streak: number;
}

export interface IWorkout {
  title: string;
  duration: number;
  difficulty: string;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, required: true },
});

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true },
  members: { type: Number, required: true },
  captain: { type: String, required: true },
});

const activitySchema = new Schema<IActivity>({
  type: { type: String, required: true },
  duration: { type: Number, required: true },
  user: { type: String, required: true },
  date: { type: String, required: true },
});

const leaderboardSchema = new Schema<ILeaderboardEntry>({
  name: { type: String, required: true },
  points: { type: Number, required: true },
  streak: { type: Number, required: true },
});

const workoutSchema = new Schema<IWorkout>({
  title: { type: String, required: true },
  duration: { type: Number, required: true },
  difficulty: { type: String, required: true },
});

export const UserModel: Model<IUser> = mongoose.models.User || model<IUser>('User', userSchema);
export const TeamModel: Model<ITeam> = mongoose.models.Team || model<ITeam>('Team', teamSchema);
export const ActivityModel: Model<IActivity> = mongoose.models.Activity || model<IActivity>('Activity', activitySchema);
export const LeaderboardModel: Model<ILeaderboardEntry> = mongoose.models.Leaderboard || model<ILeaderboardEntry>('Leaderboard', leaderboardSchema);
export const WorkoutModel: Model<IWorkout> = mongoose.models.Workout || model<IWorkout>('Workout', workoutSchema);
