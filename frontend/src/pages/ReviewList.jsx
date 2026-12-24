import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { api } from '../api.js';
import { socket } from '../socket.js';

const EVENTS = [
  'connect',
  'review:created',
  'review:updated',
  'review:deleted',
];

export default function ReviewList() {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let latest = 0;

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

    load();
    EVENTS.forEach((event) => socket.on(event, load));

    return () => {
      latest += 1;
      EVENTS.forEach((event) => socket.off(event, load));
    };
  }, []);

  async function handleDelete(id) {
    try {
      await api.remove(id);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <button onClick={() => navigate('/new')}>New Review</button>
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Content</th>
            <th>Date-time</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review, index) => (
            <tr key={review._id}>
              <td>{index + 1}</td>
              <td>{review.title}</td>
              <td className="content">{review.content}</td>
              <td>{new Date(review.createdAt).toLocaleString()}</td>
              <td>
                <button onClick={() => navigate(`/${review._id}`)}>Edit</button>
              </td>
              <td>
                <button onClick={() => handleDelete(review._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
