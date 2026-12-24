import { useEffect, useState } from 'react';
import { api } from './api.js';
import { socket } from './socket.js';

const HIGHLIGHT_MS = 3000;

export function useReviews() {
  const [reviews, setReviews] = useState([]);
  const [highlights, setHighlights] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    let latest = 0;
    const timers = new Map();

    async function load() {
      const current = ++latest;
      try {
        const data = await api.list();
        if (current !== latest) return;
        setReviews(data);
        setError('');
      } catch (err) {
        if (current === latest) setError(err.message);
      }
    }

    function highlight(type, review) {
      const id = review._id;
      setHighlights((all) => ({ ...all, [id]: { type, review } }));
      clearTimeout(timers.get(id));
      timers.set(
        id,
        setTimeout(() => {
          setHighlights(({ [id]: expired, ...rest }) => rest);
        }, HIGHLIGHT_MS),
      );
      load();
    }

    const handlers = {
      connect: load,
      'review:created': (review) => highlight('created', review),
      'review:updated': (review) => highlight('updated', review),
      'review:deleted': (review) => highlight('deleted', review),
    };

    load();
    Object.entries(handlers).forEach(([event, fn]) => socket.on(event, fn));

    return () => {
      latest += 1;
      timers.forEach(clearTimeout);
      Object.entries(handlers).forEach(([event, fn]) => socket.off(event, fn));
    };
  }, []);

  // Deleted reviews stay in the table until their highlight expires
  const byId = new Map(reviews.map((review) => [review._id, review]));
  Object.values(highlights).forEach(({ review }) =>
    byId.set(review._id, review),
  );

  const rows = [...byId.values()]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((review) => ({ ...review, status: highlights[review._id]?.type }));

  return { rows, error };
}
