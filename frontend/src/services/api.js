const RAW_API_URL =
  import.meta.env.VITE_API_URL ||
(import.meta.env.PROD ? 'https://vrudamm-global-backend-2313.vercel.app' : '');
const API_BASE = `${RAW_API_URL.replace(/\/+$/, '')}/api`;

async function request(path, options = {}) {
  const token = localStorage.getItem('vrudamm_admin_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token && path.startsWith('/admin')) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('text/csv')) {
    if (!res.ok) throw new Error('Export failed');
    return res.text();
  }

  if (!contentType.includes('application/json')) {
    throw new Error(`Unexpected API response (${res.status}) for ${path}`);
  }

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || `Request failed (${res.status})`);
  }
  return json;
}

export const api = {
  // Public
  getCategories: () => request('/categories'),
  getProducts: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  getProductBySlug: (slug) => request(`/products/${slug}`),
  getPageContent: (key) => request(`/pages/${key}`),
  getBlogs: () => request('/blogs'),
  getBlogBySlug: (slug) => request(`/blogs/${slug}`),
  getFaqs: () => request('/faqs'),
  getSeo: (path) => request(`/seo${path ? `?path=${encodeURIComponent(path)}` : ''}`),
  submitInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  sendChatMessage: (message) =>
    request('/chatbot', { method: 'POST', body: JSON.stringify({ message }) }),

  // Admin
  adminLogin: (email, password) =>
    request('/admin/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  adminDashboard: () => request('/admin/dashboard'),
  adminGet: (resource) => request(`/admin/${resource}`),
  adminCreate: (resource, data) =>
    request(`/admin/${resource}`, { method: 'POST', body: JSON.stringify(data) }),
  adminUpdate: (resource, id, data) =>
    request(`/admin/${resource}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  adminDelete: (resource, id) =>
    request(`/admin/${resource}/${id}`, { method: 'DELETE' }),
  adminExportInquiriesCsv: () => request('/admin/inquiries/export/csv'),
};
