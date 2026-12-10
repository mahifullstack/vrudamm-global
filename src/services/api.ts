const API_BASE = '/api';

async function request(path: string, options: RequestInit = {}) {
  const token =
    typeof window !== 'undefined' ? localStorage.getItem('vrudamm_admin_token') : null;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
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
  getCategories: () => request('/categories'),
  getProducts: (params: Record<string, string> = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  getProductBySlug: (slug: string) => request(`/products/${slug}`),
  getPageContent: (key: string) => request(`/pages/${key}`),
  getBlogs: () => request('/blogs'),
  getBlogBySlug: (slug: string) => request(`/blogs/${slug}`),
  getFaqs: () => request('/faqs'),
  getSeo: (path?: string) => request(`/seo${path ? `?path=${encodeURIComponent(path)}` : ''}`),
  submitInquiry: (payload: Record<string, unknown>) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  sendChatMessage: (message: string) =>
    request('/chatbot', { method: 'POST', body: JSON.stringify({ message }) }),

  // Admin
  adminLogin: (email: string, password: string) =>
    request('/admin/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  adminLogout: () => request('/admin/logout', { method: 'POST' }),
  adminDashboard: () => request('/admin/dashboard'),
  adminGet: (resource: string) => request(`/admin/${resource}`),
  adminCreate: (resource: string, data: Record<string, unknown>) =>
    request(`/admin/${resource}`, { method: 'POST', body: JSON.stringify(data) }),
  adminUpdate: (resource: string, id: string, data: Record<string, unknown>) =>
    request(`/admin/${resource}/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  adminDelete: (resource: string, id: string) =>
    request(`/admin/${resource}/${id}`, { method: 'DELETE' }),
  adminExportInquiriesCsv: () => request('/admin/inquiries/export/csv'),
};

