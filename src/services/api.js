const BASE_URL = "http://localhost:4000";

const qs = (obj = {}) => {
  const params = new URLSearchParams();
  Object.entries(obj).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") params.append(k, v);
  });
  const s = params.toString();
  return s ? `?${s}` : "";
};

export const api = {
  metrics: () => fetch(`${BASE_URL}/metrics`).then(r => r.json()),
  products: (opts = {}) => fetch(`${BASE_URL}/products${qs(opts)}`).then(r => r.json()),
  orders:   () => fetch(`${BASE_URL}/orders?_limit=10&_sort=date&_order=desc`).then(r => r.json()),
  sales:    () => fetch(`${BASE_URL}/sales`).then(r => r.json())
};
