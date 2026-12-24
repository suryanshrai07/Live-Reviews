import { useState } from 'react';
import { useNavigate } from 'react-router';
import { api } from '../api.js';

export default function ReviewList({ rows, loadError, onDeleted }) {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleDelete(id) {
    try {
      await api.remove(id);
      onDeleted(id);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <button onClick={() => navigate('/new')}>New Review</button>
      {(error || loadError) && <p className="error">{error || loadError}</p>}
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
          {rows.map((review, index) => (
            <tr key={review._id} className={review.status}>
              <td>{index + 1}</td>
              <td>{review.title}</td>
              <td className="content">{review.content}</td>
              <td>{new Date(review.createdAt).toLocaleString()}</td>
              <td>
                <button
                  disabled={review.status === 'deleted'}
                  onClick={() => navigate(`/${review._id}`)}
                >
                  Edit
                </button>
              </td>
              <td>
                <button
                  disabled={review.status === 'deleted'}
                  onClick={() => handleDelete(review._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
