import app, { connectDB } from '../server/server.js';

let databaseReady;

export default async function handler(req, res) {
  databaseReady ||= connectDB();
  await databaseReady;
  return app(req, res);
}
