import { Router } from 'express';
import Review from '../models/Review.js';

export default function reviewRoutes(io) {
  const router = Router();

  const send = (res, review, event, status = 200) => {
    if (!review) return res.status(404).json({ message: 'Review not found' });
    io.emit(event, review);
    return res.status(status).json(review);
  };

  const update = (id, deletedAt, changes) =>
    Review.findOneAndUpdate({ _id: id, deletedAt }, changes, {
      returnDocument: 'after',
      runValidators: true,
    });

  router.get('/', async (req, res) => {
    res.json(await Review.find({ deletedAt: null }).sort({ createdAt: -1 }));
  });

  router.get('/:id', async (req, res) => {
    const review = await Review.findOne({
      _id: req.params.id,
      deletedAt: null,
    });
    if (!review) return res.status(404).json({ message: 'Review not found' });
    return res.json(review);
  });

  router.post('/', async (req, res) => {
    const { title, content } = req.body ?? {};
    const review = await Review.create({ title, content });
    send(res, review, 'review:created', 201);
  });

  router.put('/:id', async (req, res) => {
    const { title, content } = req.body ?? {};
    const review = await update(req.params.id, null, { title, content });
    send(res, review, 'review:updated');
  });

  router.delete('/:id', async (req, res) => {
    const review = await update(req.params.id, null, { deletedAt: new Date() });
    send(res, review, 'review:deleted');
  });

  // Undo a delete
  router.patch('/:id/restore', async (req, res) => {
    const review = await update(
      req.params.id,
      { $ne: null },
      { deletedAt: null },
    );
    send(res, review, 'review:created');
  });

  return router;
}
