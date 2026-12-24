import { createServer } from 'node:http';
import express from 'express';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import reviewRoutes from './routes/reviews.js';

const { PORT = 5000, MONGO_URI } = process.env;

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.json());
app.use('/api/reviews', reviewRoutes(io));

app.use((err, req, res, next) => {
  const badInput = ['ValidationError', 'CastError'].includes(err.name);
  const status = badInput ? 400 : (err.status ?? 500);
  if (status === 500) console.error(err);
  res
    .status(status)
    .json({ message: status === 500 ? 'Server error' : err.message });
});

await mongoose.connect(MONGO_URI);
server.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
