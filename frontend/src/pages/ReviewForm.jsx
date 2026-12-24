import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { api } from '../api.js';

const EMPTY = { title: '', content: '' };

export default function ReviewForm({ onDeleted }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(EMPTY);
  const [form, setForm] = useState(EMPTY);
  const [ready, setReady] = useState(!id);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    api
      .get(id)
      .then(({ title, content }) => {
        setInitial({ title, content });
        setForm({ title, content });
        setReady(true);
      })
      .catch((err) => setError(err.message));
  }, [id]);

  function handleChange({ target }) {
    setForm({ ...form, [target.name]: target.value });
  }

  async function submit(action) {
    try {
      await action();
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    submit(() => (id ? api.update(id, form) : api.create(form)));
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{id ? 'Edit Review' : 'New Review'}</h2>
      {error && <p className="error">{error}</p>}

      <label>
        Title
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Content
        <textarea
          name="content"
          rows="6"
          value={form.content}
          onChange={handleChange}
          required
        />
      </label>

      <div className="actions">
        <button type="submit" disabled={!ready}>
          Save
        </button>
        <button type="button" onClick={() => setForm(initial)}>
          Reset
        </button>
        <button type="button" onClick={() => navigate('/')}>
          Cancel
        </button>
        {id && (
          <button
            type="button"
            disabled={!ready}
            onClick={() =>
              submit(async () => {
                await api.remove(id);
                onDeleted(id);
              })
            }
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}
