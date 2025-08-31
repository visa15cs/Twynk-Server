import { Schema } from 'mongoose';

export const SessionSchema = new Schema({
  sid: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  expiresAt: { type: Date, required: true },
});
SessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });