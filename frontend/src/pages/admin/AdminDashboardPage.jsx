import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bot,
  Download,
  FileText,
  FolderTree,
  Globe,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  LogOut,
  Package,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { api } from '../../services/api';

const TABS = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'products', label: 'Products', icon: Package },
  { key: 'categories', label: 'Categories', icon: FolderTree },
  { key: 'pages', label: 'Page Content', icon: FileText },
  { key: 'blogs', label: 'Blog / Insights', icon: FileText },
  { key: 'faqs', label: 'FAQs', icon: HelpCircle },
  { key: 'inquiries', label: 'Inquiries', icon: Inbox },
  { key: 'seo', label: 'SEO Metadata', icon: Search },
  { key: 'chatbot', label: 'Chatbot Knowledge', icon: Bot },
];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [items, setItems] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [editing, setEditing] = useState(null);
  const [formState, setFormState] = useState({});

  const logout = () => {
    localStorage.removeItem('vrudamm_admin_token');
    localStorage.removeItem('vrudamm_admin_user');
    navigate('/admin/login');
  };

  const loadTab = async (tab) => {
    setStatusMsg('');
    setEditing(null);
    try {
      if (tab === 'dashboard') {
        const res = await api.adminDashboard();
        setDashboard(res.data);
      } else {
        const res = await api.adminGet(tab);
        setItems(res.data || []);
      }
    } catch (err) {
      if (err.message.includes('401') || err.message.toLowerCase().includes('token')) {
        logout();
      } else {
        setStatusMsg(err.message);
      }
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('vrudamm_admin_token');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    loadTab(activeTab);
  }, [activeTab]);

  const handleDelete = async (resource, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await api.adminDelete(resource, id);
      setStatusMsg('Deleted successfully.');
      loadTab(activeTab);
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      let payload = { ...formState };
      if (activeTab === 'products') {
        if (typeof payload.applicationsText === 'string') {
          payload.applications = payload.applicationsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);
        }
        if (typeof payload.specificationsText === 'string') {
          payload.specifications = payload.specificationsText
            .split('\n')
            .map((line) => {
              const [label, ...rest] = line.split(':');
              return { label: (label || '').trim(), value: rest.join(':').trim() };
            })
            .filter((s) => s.label && s.value);
        }
        delete payload.applicationsText;
        delete payload.specificationsText;
      }

      if (editing && editing !== 'new') {
        await api.adminUpdate(activeTab, editing, payload);
        setStatusMsg('Updated successfully.');
      } else {
        await api.adminCreate(activeTab, payload);
        setStatusMsg('Created successfully.');
      }
      setEditing(null);
      loadTab(activeTab);
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  const startEdit = (item = null) => {
    if (!item) {
      setEditing('new');
      setFormState({});
      return;
    }
    const copy = { ...item };
    if (activeTab === 'products') {
      copy.applicationsText = (item.applications || []).join('\n');
      copy.specificationsText = (item.specifications || [])
        .map((s) => `${s.label}: ${s.value}`)
        .join('\n');
    }
    if (activeTab === 'chatbot' && Array.isArray(item.keywords)) {
      copy.keywords = item.keywords.join(', ');
    }
    setEditing(item.id);
    setFormState(copy);
  };

  const handleCsvExport = async () => {
    try {
      const csv = await api.adminExportInquiriesCsv();
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'vrudamm-global-inquiries.csv';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <div className="brand-name" style={{ color: '#fff', fontSize: '1.35rem' }}>
            VRUDAMM
          </div>
          <div className="brand-sub">Global Admin</div>
        </div>

        <nav className="admin-nav">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                type="button"
                className={`admin-nav-btn ${activeTab === t.key ? 'active' : ''}`}
                onClick={() => setActiveTab(t.key)}
              >
                <Icon size={17} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Link to="/" className="admin-nav-btn">
            <Globe size={17} />
            <span>View Public Site</span>
          </Link>
          <button type="button" className="admin-nav-btn" onClick={logout}>
            <LogOut size={17} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 style={{ fontSize: '1.9rem', margin: 0 }}>
              {TABS.find((t) => t.key === activeTab)?.label}
            </h1>
            <p style={{ fontSize: '0.88rem' }}>
              Changes made here reflect dynamically on the public Vrudamm Global website.
            </p>
          </div>
          {['products', 'categories', 'blogs', 'faqs', 'chatbot'].includes(activeTab) && !editing && (
            <button type="button" className="btn btn-primary" onClick={() => startEdit(null)}>
              <Plus size={16} /> Add New
            </button>
          )}
          {activeTab === 'inquiries' && (
            <button type="button" className="btn btn-outline" onClick={handleCsvExport}>
              <Download size={16} /> Export CSV
            </button>
          )}
        </div>

        {statusMsg && <div className="alert alert-success">{statusMsg}</div>}

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && dashboard && (
          <>
            <div className="admin-stats">
              <div className="admin-stat-card">
                <span>Products</span>
                <strong>{dashboard.counts.products}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Categories</span>
                <strong>{dashboard.counts.categories}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Total Inquiries</span>
                <strong>{dashboard.counts.inquiries}</strong>
              </div>
              <div className="admin-stat-card">
                <span>New Inquiries</span>
                <strong>{dashboard.counts.newInquiries}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Insights Articles</span>
                <strong>{dashboard.counts.blogs}</strong>
              </div>
              <div className="admin-stat-card">
                <span>Chatbot Topics</span>
                <strong>{dashboard.counts.knowledge}</strong>
              </div>
            </div>

            <div className="admin-panel-card">
              <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>Recent B2B Inquiries</h2>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Buyer</th>
                    <th>Company</th>
                    <th>Country</th>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(dashboard.recentInquiries || []).map((inq) => (
                    <tr key={inq.id}>
                      <td>{inq.fullName}</td>
                      <td>{inq.companyName}</td>
                      <td>{inq.country}</td>
                      <td>{inq.productInterestedIn}</td>
                      <td>{inq.requiredQuantity}</td>
                      <td>
                        <span className={`badge badge-${inq.status}`}>{inq.status}</span>
                      </td>
                    </tr>
                  ))}
                  {(dashboard.recentInquiries || []).length === 0 && (
                    <tr>
                      <td colSpan={6}>No inquiries submitted yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* EDITING FORM */}
        {editing && (
          <div className="admin-panel-card">
            <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>
              {editing === 'new' ? 'Create New Record' : 'Edit Record'}
            </h2>
            <form onSubmit={handleSave} className="form-grid">
              {activeTab === 'products' && (
                <>
                  <div className="form-group">
                    <label>Product Name *</label>
                    <input
                      className="form-control"
                      value={formState.name || ''}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <input
                      className="form-control"
                      value={formState.category || 'Dehydrated Products'}
                      onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Image Path / URL</label>
                    <input
                      className="form-control"
                      value={formState.image || '/images/onion-flakes.jpg'}
                      onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Slug (optional)</label>
                    <input
                      className="form-control"
                      value={formState.slug || ''}
                      onChange={(e) => setFormState({ ...formState, slug: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label>Short Description *</label>
                    <textarea
                      rows={2}
                      className="form-control"
                      value={formState.shortDescription || ''}
                      onChange={(e) =>
                        setFormState({ ...formState, shortDescription: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group full">
                    <label>Full Description *</label>
                    <textarea
                      rows={4}
                      className="form-control"
                      value={formState.description || ''}
                      onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Applications (one per line)</label>
                    <textarea
                      rows={4}
                      className="form-control"
                      value={formState.applicationsText || ''}
                      onChange={(e) =>
                        setFormState({ ...formState, applicationsText: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Specifications (Label: Value per line)</label>
                    <textarea
                      rows={4}
                      className="form-control"
                      value={formState.specificationsText || ''}
                      onChange={(e) =>
                        setFormState({ ...formState, specificationsText: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Packaging Information</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={formState.packagingInfo || ''}
                      onChange={(e) =>
                        setFormState({ ...formState, packagingInfo: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Storage Information</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={formState.storageInfo || ''}
                      onChange={(e) => setFormState({ ...formState, storageInfo: e.target.value })}
                    />
                  </div>
                </>
              )}

              {activeTab === 'categories' && (
                <>
                  <div className="form-group full">
                    <label>Category Name *</label>
                    <input
                      className="form-control"
                      value={formState.name || ''}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group full">
                    <label>Description</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={formState.description || ''}
                      onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                    />
                  </div>
                </>
              )}

              {activeTab === 'pages' && (
                <>
                  <div className="form-group full">
                    <label>Page Title</label>
                    <input
                      className="form-control"
                      value={formState.title || ''}
                      onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label>Hero Heading</label>
                    <input
                      className="form-control"
                      value={formState.heroHeading || ''}
                      onChange={(e) => setFormState({ ...formState, heroHeading: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label>Hero Subheading</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={formState.heroSubheading || ''}
                      onChange={(e) =>
                        setFormState({ ...formState, heroSubheading: e.target.value })
                      }
                    />
                  </div>
                </>
              )}

              {activeTab === 'blogs' && (
                <>
                  <div className="form-group">
                    <label>Article Title *</label>
                    <input
                      className="form-control"
                      value={formState.title || ''}
                      onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <input
                      className="form-control"
                      value={formState.category || 'Industry Insights'}
                      onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label>Excerpt *</label>
                    <textarea
                      rows={2}
                      className="form-control"
                      value={formState.excerpt || ''}
                      onChange={(e) => setFormState({ ...formState, excerpt: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group full">
                    <label>Content *</label>
                    <textarea
                      rows={6}
                      className="form-control"
                      value={formState.content || ''}
                      onChange={(e) => setFormState({ ...formState, content: e.target.value })}
                      required
                    />
                  </div>
                </>
              )}

              {activeTab === 'faqs' && (
                <>
                  <div className="form-group full">
                    <label>Question *</label>
                    <input
                      className="form-control"
                      value={formState.question || ''}
                      onChange={(e) => setFormState({ ...formState, question: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group full">
                    <label>Answer *</label>
                    <textarea
                      rows={4}
                      className="form-control"
                      value={formState.answer || ''}
                      onChange={(e) => setFormState({ ...formState, answer: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <input
                      className="form-control"
                      value={formState.category || 'General'}
                      onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Sort Order</label>
                    <input
                      type="number"
                      className="form-control"
                      value={formState.order ?? 0}
                      onChange={(e) => setFormState({ ...formState, order: e.target.value })}
                    />
                  </div>
                </>
              )}

              {activeTab === 'seo' && (
                <>
                  <div className="form-group">
                    <label>Page Path</label>
                    <input
                      className="form-control"
                      value={formState.pagePath || ''}
                      onChange={(e) => setFormState({ ...formState, pagePath: e.target.value })}
                      disabled={editing !== 'new'}
                    />
                  </div>
                  <div className="form-group">
                    <label>Meta Title</label>
                    <input
                      className="form-control"
                      value={formState.title || ''}
                      onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label>Meta Description</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={formState.description || ''}
                      onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label>Keywords</label>
                    <input
                      className="form-control"
                      value={formState.keywords || ''}
                      onChange={(e) => setFormState({ ...formState, keywords: e.target.value })}
                    />
                  </div>
                </>
              )}

              {activeTab === 'chatbot' && (
                <>
                  <div className="form-group">
                    <label>Topic *</label>
                    <input
                      className="form-control"
                      value={formState.topic || ''}
                      onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Keywords (comma-separated)</label>
                    <input
                      className="form-control"
                      value={formState.keywords || ''}
                      onChange={(e) => setFormState({ ...formState, keywords: e.target.value })}
                    />
                  </div>
                  <div className="form-group full">
                    <label>Assistant Answer *</label>
                    <textarea
                      rows={4}
                      className="form-control"
                      value={formState.answer || ''}
                      onChange={(e) => setFormState({ ...formState, answer: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group full">
                    <label>Suggested Action Path (e.g. /products or /contact)</label>
                    <input
                      className="form-control"
                      value={formState.suggestedAction || ''}
                      onChange={(e) =>
                        setFormState({ ...formState, suggestedAction: e.target.value })
                      }
                    />
                  </div>
                </>
              )}

              <div className="form-group full" style={{ display: 'flex', flexDirection: 'row', gap: 12 }}>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TABLE VIEWS */}
        {activeTab !== 'dashboard' && !editing && (
          <div className="admin-panel-card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title / Name</th>
                  <th>Details</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>
                        {item.name ||
                          item.title ||
                          item.question ||
                          item.topic ||
                          item.pagePath ||
                          item.pageKey ||
                          `${item.fullName} (${item.companyName})`}
                      </strong>
                    </td>
                    <td>
                      {activeTab === 'inquiries' ? (
                        <div>
                          <div>
                            {item.businessEmail} · {item.country} · {item.phoneWhatsapp}
                          </div>
                          <div>
                            <strong>{item.productInterestedIn}</strong> — Qty: {item.requiredQuantity}
                          </div>
                          {item.message && <div style={{ opacity: 0.75 }}>{item.message}</div>}
                        </div>
                      ) : (
                        item.shortDescription ||
                        item.description ||
                        item.answer ||
                        item.excerpt ||
                        item.heroHeading ||
                        ''
                      )}
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {activeTab === 'inquiries' ? (
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <select
                            className="form-control"
                            style={{ padding: '6px 10px', width: 'auto' }}
                            value={item.status}
                            onChange={async (e) => {
                              await api.adminUpdate('inquiries', item.id, { status: e.target.value });
                              loadTab('inquiries');
                            }}
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="quoted">Quoted</option>
                            <option value="archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '6px 10px' }}
                            onClick={() => handleDelete('inquiries', item.id)}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '6px 12px' }}
                            onClick={() => startEdit(item)}
                          >
                            Edit
                          </button>
                          {['products', 'categories', 'blogs', 'faqs', 'chatbot'].includes(
                            activeTab
                          ) && (
                            <button
                              type="button"
                              className="btn btn-outline"
                              style={{ padding: '6px 10px' }}
                              onClick={() => handleDelete(activeTab, item.id)}
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={3}>No records found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

