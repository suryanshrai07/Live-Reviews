async function request(path = '', method = 'GET', body) {
  const res = await fetch(`/api/reviews${path}`, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message ?? 'Request failed');
  return data;
}

export const api = {
  list: () => request(),
  get: (id) => request(`/${id}`),
  create: (review) => request('', 'POST', review),
  update: (id, review) => request(`/${id}`, 'PUT', review),
  remove: (id) => request(`/${id}`, 'DELETE'),
  restore: (id) => request(`/${id}/restore`, 'PATCH'),
};
