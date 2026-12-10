'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Award,
  Bot,
  Download,
  ExternalLink,
  Factory,
  FileText,
  FlaskConical,
  FolderTree,
  Globe,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  type LucideIcon,
  LogOut,
  Menu,
  Package,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import { api } from '@/services/api';

type AdminTabKey =
  | 'dashboard'
  | 'products'
  | 'categories'
  | 'pages'
  | 'certifications'
  | 'process-editor'
  | 'quality-editor'
  | 'site-settings'
  | 'blogs'
  | 'faqs'
  | 'inquiries'
  | 'seo'
  | 'chatbot';

interface NavGroup {
  label: string;
  items: { key: AdminTabKey; label: string; icon: LucideIcon }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [{ key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Catalog',
    items: [
      { key: 'products', label: 'Products', icon: Package },
      { key: 'categories', label: 'Categories', icon: FolderTree },
    ],
  },
  {
    label: 'Website Sections',
    items: [
      { key: 'certifications', label: 'Certifications', icon: Award },
      { key: 'process-editor', label: 'Process & Factory', icon: Factory },
      { key: 'quality-editor', label: 'Quality & COA Lab', icon: FlaskConical },
      { key: 'site-settings', label: 'Site & Social Links', icon: Settings },
      { key: 'pages', label: 'All Page Content', icon: FileText },
    ],
  },
  {
    label: 'Content & Leads',
    items: [
      { key: 'inquiries', label: 'B2B Inquiries', icon: Inbox },
      { key: 'blogs', label: 'Blog / Insights', icon: FileText },
      { key: 'faqs', label: 'FAQs', icon: HelpCircle },
      { key: 'seo', label: 'SEO Metadata', icon: Search },
      { key: 'chatbot', label: 'Chatbot Knowledge', icon: Bot },
    ],
  },
];

const ALL_TABS = NAV_GROUPS.flatMap((g) => g.items);

const IMAGE_PRESETS = [
  { label: 'Pink Onion Powder', path: '/images/pink-onion-powder.jpg' },
  { label: 'Red Onion Powder', path: '/images/red-onion-powder.jpg' },
  { label: 'White Onion Powder', path: '/images/onion-powder.jpg' },
  { label: 'White Onion Flakes', path: '/images/onion-flakes.jpg' },
  { label: 'Red Onion Flakes', path: '/images/red-onion-flakes.jpg' },
  { label: 'Pink Onion Flakes', path: '/images/pink-onion-flakes.jpg' },
  { label: 'Garlic Powder', path: '/images/garlic-powder.jpg' },
  { label: 'Garlic Flakes', path: '/images/garlic-flakes.jpg' },
  { label: 'Allium Showcase', path: '/images/hero-spices.jpg' },
];

const PAGE_SHORTCUT_MAP: Record<string, string> = {
  certifications: 'home',
  'process-editor': 'process',
  'quality-editor': 'quality',
  'site-settings': 'settings',
};

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTabKey>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState('admin@vrudammglobal.com');
  const [dashboard, setDashboard] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [statusType, setStatusType] = useState<'success' | 'error'>('success');
  const [editing, setEditing] = useState<string | null>(null);
  const [formState, setFormState] = useState<Record<string, any>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState('');

  const showStatus = (msg: string, type: 'success' | 'error' = 'success') => {
    setStatusMsg(msg);
    setStatusType(type);
  };

  const logout = async () => {
    await api.adminLogout().catch(() => {});
    localStorage.removeItem('vrudamm_admin_token');
    localStorage.removeItem('vrudamm_admin_user');
    router.push('/admin/login');
  };

  const preparePageEditState = (item: any) => {
    const sections = item.sections && typeof item.sections === 'object' ? { ...item.sections } : {};
    return {
      ...item,
      sections: {
        ...sections,
        certifications: Array.isArray(sections.certifications) ? sections.certifications : [],
        metrics: Array.isArray(sections.metrics) ? sections.metrics : [],
        stages: Array.isArray(sections.stages) ? sections.stages : [],
        labTests: Array.isArray(sections.labTests) ? sections.labTests : [],
        team: Array.isArray(sections.team) ? sections.team : [],
      },
    };
  };

  const loadTab = async (tab: AdminTabKey) => {
    setStatusMsg('');
    setEditing(null);
    setSearchQuery('');
    setCategoryFilter('');
    setInquiryStatusFilter('');
    setLoading(true);
    try {
      const dashPromise = api.adminDashboard();
      if (tab === 'dashboard') {
        const res = await dashPromise;
        setDashboard(res.data);
      } else if (PAGE_SHORTCUT_MAP[tab]) {
        const [dashRes, pagesRes] = await Promise.all([dashPromise, api.adminGet('pages')]);
        setDashboard(dashRes.data);
        const allPages = pagesRes.data || [];
        setItems(allPages);
        const targetKey = PAGE_SHORTCUT_MAP[tab];
        const found = allPages.find((p: any) => p.pageKey === targetKey);
        if (found) {
          setEditing(found.id);
          setFormState(preparePageEditState(found));
        } else {
          showStatus(`Page record "${targetKey}" not found.`, 'error');
        }
      } else {
        const calls: Promise<any>[] = [dashPromise, api.adminGet(tab)];
        if (tab === 'products') {
          calls.push(api.adminGet('categories'));
        }
        const [dashRes, res, catRes] = await Promise.all(calls);
        setDashboard(dashRes.data);
        setItems(res.data || []);
        if (catRes?.data) {
          setCategories(catRes.data);
        }
      }
    } catch (err: any) {
      const msg = err?.message || 'Failed to load data';
      if (msg.includes('401') || msg.toLowerCase().includes('token')) {
        logout();
      } else {
        showStatus(msg, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('vrudamm_admin_token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    try {
      const rawUser = localStorage.getItem('vrudamm_admin_user');
      if (rawUser) {
        const u = JSON.parse(rawUser);
        if (u?.email) setAdminEmail(u.email);
      }
    } catch {
      // ignore invalid stored user
    }
    loadTab(activeTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const handleDelete = async (resource: string, id: string) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await api.adminDelete(resource, id);
      showStatus('Deleted successfully.');
      loadTab(activeTab);
    } catch (err: any) {
      showStatus(err?.message || 'Delete failed', 'error');
    }
  };

  const handleQuickProductToggle = async (
    product: any,
    field: 'isActive' | 'isFeatured'
  ) => {
    try {
      await api.adminUpdate('products', product.id, {
        [field]: !product[field],
      });
      setItems((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, [field]: !product[field] } : p))
      );
      showStatus(
        `${product.name} ${field === 'isActive' ? 'visibility' : 'featured status'} updated.`
      );
    } catch (err: any) {
      showStatus(err?.message || 'Update failed', 'error');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const apiResource = PAGE_SHORTCUT_MAP[activeTab] ? 'pages' : activeTab;

    try {
      const payload: Record<string, any> = { ...formState };
      if (apiResource === 'products') {
        if (typeof payload.applicationsText === 'string') {
          payload.applications = payload.applicationsText
            .split('\n')
            .map((s: string) => s.trim())
            .filter(Boolean);
        }
        if (typeof payload.specificationsText === 'string') {
          payload.specifications = payload.specificationsText
            .split('\n')
            .map((line: string) => {
              const [label, ...rest] = line.split(':');
              return { label: (label || '').trim(), value: rest.join(':').trim() };
            })
            .filter((s: any) => s.label && s.value);
        }
        if (typeof payload.qualityGradesText === 'string') {
          payload.qualityGrades = payload.qualityGradesText
            .split(',')
            .map((s: string) => s.trim())
            .filter(Boolean);
        }
        payload.forms = Array.isArray(payload.forms)
          ? payload.forms.filter((r: any) => r.form && r.size)
          : [];
        payload.fullForms = Array.isArray(payload.fullForms)
          ? payload.fullForms.filter((r: any) => r.form && r.size)
          : [];
        payload.metrics = Array.isArray(payload.metrics)
          ? payload.metrics.filter((m: any) => m.label && m.value)
          : [];
        if (payload.category) {
          payload.categorySlug = toSlug(payload.category);
        }
        delete payload.applicationsText;
        delete payload.specificationsText;
        delete payload.qualityGradesText;
      }

      if (editing && editing !== 'new') {
        await api.adminUpdate(apiResource, editing, payload);
        showStatus('Saved and published to website.');
      } else {
        await api.adminCreate(apiResource, payload);
        showStatus('Created and published to website.');
      }

      if (!PAGE_SHORTCUT_MAP[activeTab]) {
        setEditing(null);
        loadTab(activeTab);
      } else {
        const res = await api.adminGet('pages');
        const found = (res.data || []).find((p: any) => p.pageKey === PAGE_SHORTCUT_MAP[activeTab]);
        if (found) setFormState(preparePageEditState(found));
      }
    } catch (err: any) {
      showStatus(err?.message || 'Save failed', 'error');
    }
  };

  const startEdit = (item: any = null) => {
    setStatusMsg('');
    if (!item) {
      setEditing('new');
      if (activeTab === 'products') {
        const defaultCat = categories[0]?.name || 'Dehydrated Onion';
        setFormState({
          category: defaultCat,
          categorySlug: toSlug(defaultCat),
          image: '/images/onion-powder.jpg',
          badge: 'Export Quality',
          isActive: true,
          isFeatured: true,
          forms: [
            { form: 'Standard Powder', size: '80–100 Mesh', packing: 'Packing: 20 kg' },
          ],
          metrics: [
            { label: 'Moisture:', value: 'Max 6.0 – 6.5%' },
            { label: 'Total Ash:', value: 'Max 4.0 – 5.0%' },
            { label: 'Origin:', value: 'Gujarat, India' },
            { label: 'Color:', value: 'Natural' },
            { label: 'Aroma:', value: 'Balanced Flavor' },
            { label: 'Taste:', value: 'Characteristic' },
          ],
          qualityGradesText: 'Pre-Grade, A-Grade, Commercial Grade',
        });
      } else {
        setFormState({ isActive: true, isPublished: true });
      }
      return;
    }

    if (activeTab === 'pages') {
      setEditing(item.id);
      setFormState(preparePageEditState(item));
      return;
    }

    const copy: Record<string, any> = { ...item };
    if (activeTab === 'products') {
      copy.applicationsText = (item.applications || []).join('\n');
      copy.specificationsText = (item.specifications || [])
        .map((s: any) => `${s.label}: ${s.value}`)
        .join('\n');
      copy.qualityGradesText = Array.isArray(item.qualityGrades)
        ? item.qualityGrades.join(', ')
        : 'Pre-Grade, A-Grade, Commercial Grade';
      copy.forms = Array.isArray(item.forms) ? item.forms : [];
      copy.fullForms = Array.isArray(item.fullForms) ? item.fullForms : [];
      copy.metrics = Array.isArray(item.metrics) ? item.metrics : [];
      copy.badge = item.badge || 'Export Quality';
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
    } catch (err: any) {
      showStatus(err?.message || 'CSV export failed', 'error');
    }
  };

  const filteredItems = useMemo(() => {
    let list = items;
    if (activeTab === 'products' && categoryFilter) {
      list = list.filter(
        (p) =>
          p.categorySlug === categoryFilter ||
          String(p.category || '').toLowerCase() === categoryFilter.toLowerCase()
      );
    }
    if (activeTab === 'inquiries' && inquiryStatusFilter) {
      list = list.filter((i) => i.status === inquiryStatusFilter);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
    }
    return list;
  }, [items, activeTab, categoryFilter, inquiryStatusFilter, searchQuery]);

  const counts = dashboard?.counts || {};
  const tabCountMap: Partial<Record<AdminTabKey, number>> = {
    products: counts.products,
    categories: counts.categories,
    inquiries: counts.inquiries,
    blogs: counts.blogs,
    faqs: counts.faqs,
    chatbot: counts.knowledge,
  };

  const updateSections = (patch: Record<string, any>) => {
    setFormState((prev) => ({
      ...prev,
      sections: {
        ...(prev.sections || {}),
        ...patch,
      },
    }));
  };

  const effectivePageKey = PAGE_SHORTCUT_MAP[activeTab] || formState.pageKey;

  return (
    <div className="admin-shell">
      <div className="admin-mobile-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/images/vrundamm-logo-white.png" alt="Vrudamm" className="admin-brand-logo" />
          <span style={{ fontWeight: 700, fontFamily: 'var(--font-sans)' }}>
            Vrudamm Admin
          </span>
        </div>
        <button
          type="button"
          className="admin-mobile-toggle"
          onClick={() => setMobileNavOpen((v) => !v)}
        >
          {mobileNavOpen ? <X size={16} /> : <Menu size={16} />}
          <span>Menu</span>
        </button>
      </div>

      <aside className={`admin-sidebar${mobileNavOpen ? ' is-open' : ''}`}>
        <div className="admin-brand-card">
          <img src="/images/vrundamm-logo-white.png" alt="Vrudamm Global" className="admin-brand-logo" />
          <div>
            <div className="admin-brand-title">Vrudamm Global</div>
            <div className="admin-brand-sub">Admin CMS</div>
          </div>
        </div>

        <nav className="admin-nav">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <div className="admin-nav-group-label">{group.label}</div>
              {group.items.map((t) => {
                const Icon = t.icon;
                const count = tabCountMap[t.key];
                return (
                  <button
                    key={t.key}
                    type="button"
                    className={`admin-nav-btn ${activeTab === t.key ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab(t.key);
                      setMobileNavOpen(false);
                    }}
                  >
                    <span className="admin-nav-btn-left">
                      <Icon size={16} />
                      <span>{t.label}</span>
                    </span>
                    {count !== undefined && <span className="admin-nav-count">{count}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-chip" title={adminEmail}>
            Signed in: {adminEmail}
          </div>
          <Link href="/" target="_blank" className="admin-nav-btn">
            <span className="admin-nav-btn-left">
              <Globe size={16} />
              <span>View Public Site</span>
            </span>
            <ExternalLink size={13} />
          </Link>
          <button type="button" className="admin-nav-btn" onClick={logout}>
            <span className="admin-nav-btn-left">
              <LogOut size={16} />
              <span>Sign Out</span>
            </span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1 className="admin-header-title">
              {ALL_TABS.find((t) => t.key === activeTab)?.label}
            </h1>
            <p className="admin-header-sub">
              Manage products, website sections, and buyer inquiries in real time.
            </p>
          </div>
          <div className="admin-header-actions">
            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: '8px 14px', fontSize: '0.84rem' }}
              onClick={() => loadTab(activeTab)}
              disabled={loading}
            >
              <RefreshCw size={14} />
              <span>Refresh</span>
            </button>
            {['products', 'categories', 'blogs', 'faqs', 'chatbot'].includes(activeTab) &&
              !editing && (
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                  onClick={() => startEdit(null)}
                >
                  <Plus size={15} /> Add New
                </button>
              )}
            {activeTab === 'inquiries' && (
              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                onClick={handleCsvExport}
              >
                <Download size={15} /> Export CSV
              </button>
            )}
          </div>
        </div>

        {statusMsg && (
          <div className={`alert ${statusType === 'error' ? 'alert-error' : 'alert-success'}`}>
            {statusMsg}
          </div>
        )}

        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && dashboard && (
          <>
            <div className="admin-stats">
              <button
                type="button"
                className="admin-stat-card"
                onClick={() => setActiveTab('products')}
              >
                <div className="admin-stat-top">
                  <span>Products</span>
                  <div className="admin-stat-icon">
                    <Package size={16} />
                  </div>
                </div>
                <strong>{dashboard.counts.products}</strong>
              </button>
              <button
                type="button"
                className="admin-stat-card"
                onClick={() => setActiveTab('categories')}
              >
                <div className="admin-stat-top">
                  <span>Categories</span>
                  <div className="admin-stat-icon">
                    <FolderTree size={16} />
                  </div>
                </div>
                <strong>{dashboard.counts.categories}</strong>
              </button>
              <button
                type="button"
                className="admin-stat-card"
                onClick={() => setActiveTab('inquiries')}
              >
                <div className="admin-stat-top">
                  <span>B2B Inquiries</span>
                  <div className="admin-stat-icon">
                    <Inbox size={16} />
                  </div>
                </div>
                <strong>{dashboard.counts.inquiries}</strong>
              </button>
              <button
                type="button"
                className="admin-stat-card"
                onClick={() => setActiveTab('blogs')}
              >
                <div className="admin-stat-top">
                  <span>Insights Articles</span>
                  <div className="admin-stat-icon">
                    <FileText size={16} />
                  </div>
                </div>
                <strong>{dashboard.counts.blogs}</strong>
              </button>
            </div>

            <div className="admin-section-grid">
              <button
                type="button"
                className="admin-shortcut-card"
                onClick={() => setActiveTab('products')}
              >
                <div className="admin-shortcut-icon">
                  <Package size={18} />
                </div>
                <div>
                  <div className="admin-shortcut-title">Products &amp; Specifications</div>
                  <div className="admin-shortcut-desc">
                    Edit onion/garlic products, mesh sizes, packing &amp; grades
                  </div>
                </div>
              </button>
              <button
                type="button"
                className="admin-shortcut-card"
                onClick={() => setActiveTab('categories')}
              >
                <div className="admin-shortcut-icon">
                  <FolderTree size={18} />
                </div>
                <div>
                  <div className="admin-shortcut-title">Product Categories</div>
                  <div className="admin-shortcut-desc">
                    Manage Dehydrated Onion &amp; Dehydrated Garlic tabs
                  </div>
                </div>
              </button>
              <button
                type="button"
                className="admin-shortcut-card"
                onClick={() => setActiveTab('certifications')}
              >
                <div className="admin-shortcut-icon">
                  <Award size={18} />
                </div>
                <div>
                  <div className="admin-shortcut-title">Home Certifications</div>
                  <div className="admin-shortcut-desc">
                    Manage IEC, APEDA, FIEO, Halal, FSSAI &amp; MSME marquee logos
                  </div>
                </div>
              </button>
              <button
                type="button"
                className="admin-shortcut-card"
                onClick={() => setActiveTab('process-editor')}
              >
                <div className="admin-shortcut-icon">
                  <Factory size={18} />
                </div>
                <div>
                  <div className="admin-shortcut-title">Process &amp; Factory</div>
                  <div className="admin-shortcut-desc">
                    Edit the 7 dehydration stages, photos &amp; quality checks
                  </div>
                </div>
              </button>
              <button
                type="button"
                className="admin-shortcut-card"
                onClick={() => setActiveTab('quality-editor')}
              >
                <div className="admin-shortcut-icon">
                  <FlaskConical size={18} />
                </div>
                <div>
                  <div className="admin-shortcut-title">Quality Lab &amp; COA</div>
                  <div className="admin-shortcut-desc">
                    Update lab testing photos &amp; Certificate of Analysis
                  </div>
                </div>
              </button>
              <button
                type="button"
                className="admin-shortcut-card"
                onClick={() => setActiveTab('site-settings')}
              >
                <div className="admin-shortcut-icon">
                  <Settings size={18} />
                </div>
                <div>
                  <div className="admin-shortcut-title">Contact &amp; Social Links</div>
                  <div className="admin-shortcut-desc">
                    Update email, phone, Facebook, Instagram &amp; LinkedIn
                  </div>
                </div>
              </button>
            </div>

            <div className="admin-panel-card">
              <div className="admin-toolbar">
                <h2 style={{ fontSize: '1.08rem', fontWeight: 700, margin: 0 }}>
                  Recent B2B Inquiries
                </h2>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                  onClick={() => setActiveTab('inquiries')}
                >
                  View All Inquiries
                </button>
              </div>
              <div className="admin-table-wrap">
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
                    {(dashboard.recentInquiries || []).map((inq: any) => (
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
            </div>
          </>
        )}

        {/* EDITING FORM */}
        {editing && (
          <div className="admin-panel-card">
            <div className="admin-toolbar" style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: '1.35rem', margin: 0 }}>
                {editing === 'new'
                  ? 'Create New Record'
                  : PAGE_SHORTCUT_MAP[activeTab]
                  ? `Editing: ${ALL_TABS.find((t) => t.key === activeTab)?.label}`
                  : `Edit Record`}
              </h2>
              {!PAGE_SHORTCUT_MAP[activeTab] && (
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '7px 14px' }}
                  onClick={() => setEditing(null)}
                >
                  Back to List
                </button>
              )}
            </div>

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
                    <label>Category *</label>
                    <select
                      className="form-control"
                      value={formState.category || 'Dehydrated Onion'}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          category: e.target.value,
                          categorySlug: toSlug(e.target.value),
                        })
                      }
                    >
                      {categories.length > 0 ? (
                        categories.map((cat) => (
                          <option key={cat.id || cat.slug} value={cat.name}>
                            {cat.name}
                          </option>
                        ))
                      ) : (
                        <>
                          <option value="Dehydrated Onion">Dehydrated Onion</option>
                          <option value="Dehydrated Garlic">Dehydrated Garlic</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Image Path / Preset</label>
                    <div className="admin-image-preview-row">
                      {formState.image && (
                        <img
                          src={formState.image}
                          alt="Preview"
                          className="admin-thumb"
                        />
                      )}
                      <input
                        className="form-control"
                        value={formState.image || ''}
                        onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                        placeholder="/images/onion-powder.jpg"
                      />
                    </div>
                    <select
                      className="form-control"
                      style={{ marginTop: 6 }}
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          setFormState({ ...formState, image: e.target.value });
                        }
                      }}
                    >
                      <option value="">Choose preset photo...</option>
                      {IMAGE_PRESETS.map((img) => (
                        <option key={img.path} value={img.path}>
                          {img.label} ({img.path})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Slug &amp; Badge</label>
                    <input
                      className="form-control"
                      value={formState.slug || ''}
                      onChange={(e) => setFormState({ ...formState, slug: e.target.value })}
                      placeholder="auto-generated if empty"
                    />
                    <input
                      className="form-control"
                      style={{ marginTop: 6 }}
                      value={formState.badge || 'Export Quality'}
                      onChange={(e) => setFormState({ ...formState, badge: e.target.value })}
                      placeholder="Card badge (e.g. Export Quality)"
                    />
                  </div>

                  <div className="form-group full">
                    <div className="admin-checkbox-row">
                      <label className="admin-checkbox-label">
                        <input
                          type="checkbox"
                          checked={formState.isActive !== false}
                          onChange={(e) =>
                            setFormState({ ...formState, isActive: e.target.checked })
                          }
                        />
                        <span>Active (Visible on Public Website)</span>
                      </label>
                      <label className="admin-checkbox-label">
                        <input
                          type="checkbox"
                          checked={formState.isFeatured !== false}
                          onChange={(e) =>
                            setFormState({ ...formState, isFeatured: e.target.checked })
                          }
                        />
                        <span>Featured (Show in Home Carousel)</span>
                      </label>
                    </div>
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

                  {/* Available Forms & Packing Builder */}
                  <div className="admin-form-section">
                    <div className="admin-form-section-head">
                      <h3>Available Forms &amp; Packing (Shown on /products Card)</h3>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                        onClick={() =>
                          setFormState({
                            ...formState,
                            forms: [
                              ...(formState.forms || []),
                              { form: 'Flakes', size: '10–25 mm', packing: 'Packing: 14 kg' },
                            ],
                          })
                        }
                      >
                        <Plus size={14} /> Add Form Row
                      </button>
                    </div>
                    <div className="admin-row-editor">
                      {(formState.forms || []).map((row: any, idx: number) => (
                        <div key={idx} className="admin-row-item">
                          <input
                            className="form-control"
                            placeholder="Form (e.g. Standard Powder)"
                            value={row.form || ''}
                            onChange={(e) => {
                              const next = [...(formState.forms || [])];
                              next[idx] = { ...row, form: e.target.value };
                              setFormState({ ...formState, forms: next });
                            }}
                          />
                          <input
                            className="form-control"
                            placeholder="Size / Mesh (e.g. 80–100 Mesh)"
                            value={row.size || ''}
                            onChange={(e) => {
                              const next = [...(formState.forms || [])];
                              next[idx] = { ...row, size: e.target.value };
                              setFormState({ ...formState, forms: next });
                            }}
                          />
                          <input
                            className="form-control"
                            placeholder="Packing (e.g. Packing: 20 kg)"
                            value={row.packing || ''}
                            onChange={(e) => {
                              const next = [...(formState.forms || [])];
                              next[idx] = { ...row, packing: e.target.value };
                              setFormState({ ...formState, forms: next });
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '8px 10px' }}
                            onClick={() => {
                              const next = [...(formState.forms || [])];
                              next.splice(idx, 1);
                              setFormState({ ...formState, forms: next });
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Product Spec Metrics Builder */}
                  <div className="admin-form-section">
                    <div className="admin-form-section-head">
                      <h3>Product Specifications Grid (Moisture, Ash, Origin, Color, Aroma, Taste)</h3>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                        onClick={() =>
                          setFormState({
                            ...formState,
                            metrics: [...(formState.metrics || []), { label: '', value: '' }],
                          })
                        }
                      >
                        <Plus size={14} /> Add Metric
                      </button>
                    </div>
                    <div className="admin-row-editor">
                      {(formState.metrics || []).map((m: any, idx: number) => (
                        <div key={idx} className="admin-row-item admin-row-item--2col">
                          <input
                            className="form-control"
                            placeholder="Label (e.g. Moisture:)"
                            value={m.label || ''}
                            onChange={(e) => {
                              const next = [...(formState.metrics || [])];
                              next[idx] = { ...m, label: e.target.value };
                              setFormState({ ...formState, metrics: next });
                            }}
                          />
                          <input
                            className="form-control"
                            placeholder="Value (e.g. Max 6.0 – 6.5%)"
                            value={m.value || ''}
                            onChange={(e) => {
                              const next = [...(formState.metrics || [])];
                              next[idx] = { ...m, value: e.target.value };
                              setFormState({ ...formState, metrics: next });
                            }}
                          />
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '8px 10px' }}
                            onClick={() => {
                              const next = [...(formState.metrics || [])];
                              next.splice(idx, 1);
                              setFormState({ ...formState, metrics: next });
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="form-group full">
                    <label>Quality Grades (comma-separated)</label>
                    <input
                      className="form-control"
                      value={formState.qualityGradesText || ''}
                      onChange={(e) =>
                        setFormState({ ...formState, qualityGradesText: e.target.value })
                      }
                      placeholder="Pre-Grade, A-Grade, Commercial Grade"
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
                    <label>Overview Spec Table (Label: Value per line)</label>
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
                  <div className="form-group full">
                    <label className="admin-checkbox-label">
                      <input
                        type="checkbox"
                        checked={formState.isActive !== false}
                        onChange={(e) =>
                          setFormState({ ...formState, isActive: e.target.checked })
                        }
                      />
                      <span>Active Category</span>
                    </label>
                  </div>
                </>
              )}

              {(activeTab === 'pages' || Boolean(PAGE_SHORTCUT_MAP[activeTab])) && (
                <>
                  {effectivePageKey !== 'settings' && (
                    <>
                      <div className="form-group">
                        <label>Page Title</label>
                        <input
                          className="form-control"
                          value={formState.title || ''}
                          onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Subtitle</label>
                        <input
                          className="form-control"
                          value={formState.subtitle || ''}
                          onChange={(e) => setFormState({ ...formState, subtitle: e.target.value })}
                        />
                      </div>
                      <div className="form-group full">
                        <label>Hero Heading</label>
                        <input
                          className="form-control"
                          value={formState.heroHeading || ''}
                          onChange={(e) =>
                            setFormState({ ...formState, heroHeading: e.target.value })
                          }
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

                  {effectivePageKey === 'home' && (
                    <>
                      <div className="form-group full">
                        <label>Home About Title</label>
                        <input
                          className="form-control"
                          value={formState.sections?.aboutTitle || ''}
                          onChange={(e) => updateSections({ aboutTitle: e.target.value })}
                        />
                      </div>
                      <div className="form-group full">
                        <label>Home About Body</label>
                        <textarea
                          rows={3}
                          className="form-control"
                          value={formState.sections?.aboutBody || ''}
                          onChange={(e) => updateSections({ aboutBody: e.target.value })}
                        />
                      </div>

                      <div className="admin-form-section">
                        <div className="admin-form-section-head">
                          <h3>Circular Certifications Marquee Logos</h3>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            onClick={() =>
                              updateSections({
                                certifications: [
                                  ...(formState.sections?.certifications || []),
                                  {
                                    id: `cert-${Date.now()}`,
                                    alt: 'New Certification',
                                    src: '/images/certs/iso22000.png',
                                    roundFill: false,
                                  },
                                ],
                              })
                            }
                          >
                            <Plus size={14} /> Add Logo
                          </button>
                        </div>

                        <div className="form-group" style={{ marginBottom: 12 }}>
                          <label>Certifications Section Heading</label>
                          <input
                            className="form-control"
                            value={formState.sections?.certificationsHeading || ''}
                            onChange={(e) =>
                              updateSections({ certificationsHeading: e.target.value })
                            }
                          />
                        </div>

                        <div className="admin-row-editor">
                          {(formState.sections?.certifications || []).map(
                            (cert: any, idx: number) => (
                              <div key={cert.id || idx} className="admin-row-item">
                                <div className="admin-image-preview-row">
                                  <img
                                    src={cert.src}
                                    alt={cert.alt}
                                    className="admin-thumb-round"
                                  />
                                  <input
                                    className="form-control"
                                    placeholder="Alt Label (e.g. FSSAI)"
                                    value={cert.alt || ''}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.certifications || [])];
                                      next[idx] = { ...cert, alt: e.target.value };
                                      updateSections({ certifications: next });
                                    }}
                                  />
                                </div>
                                <input
                                  className="form-control"
                                  placeholder="/images/certs/fssai.png"
                                  value={cert.src || ''}
                                  onChange={(e) => {
                                    const next = [...(formState.sections?.certifications || [])];
                                    next[idx] = { ...cert, src: e.target.value };
                                    updateSections({ certifications: next });
                                  }}
                                />
                                <label className="admin-checkbox-label">
                                  <input
                                    type="checkbox"
                                    checked={Boolean(cert.roundFill)}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.certifications || [])];
                                      next[idx] = { ...cert, roundFill: e.target.checked };
                                      updateSections({ certifications: next });
                                    }}
                                  />
                                  <span>Navy Fill</span>
                                </label>
                                <button
                                  type="button"
                                  className="btn btn-outline"
                                  style={{ padding: '8px 10px' }}
                                  onClick={() => {
                                    const next = [...(formState.sections?.certifications || [])];
                                    next.splice(idx, 1);
                                    updateSections({ certifications: next });
                                  }}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </>
                  )}

                  {effectivePageKey === 'about' && (
                    <>
                      <div className="form-group full">
                        <label>Our Story</label>
                        <textarea
                          rows={3}
                          className="form-control"
                          value={formState.sections?.story || ''}
                          onChange={(e) => updateSections({ story: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Our Mission</label>
                        <textarea
                          rows={3}
                          className="form-control"
                          value={formState.sections?.mission || ''}
                          onChange={(e) => updateSections({ mission: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Our Vision</label>
                        <textarea
                          rows={3}
                          className="form-control"
                          value={formState.sections?.vision || ''}
                          onChange={(e) => updateSections({ vision: e.target.value })}
                        />
                      </div>

                      <div className="form-group full" style={{ marginTop: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                          <label style={{ margin: 0 }}>Team Members (About Us)</label>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() =>
                              updateSections({
                                team: [
                                  ...(formState.sections?.team || []),
                                  { name: '', position: '', bio: '', photo: '' },
                                ],
                              })
                            }
                          >
                            + Add Team Member
                          </button>
                        </div>

                        {(formState.sections?.team || []).length === 0 ? (
                          <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: 0 }}>
                            No team members added yet. Click &quot;+ Add Team Member&quot; to add your team.
                          </p>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {(formState.sections?.team || []).map((member: any, idx: number) => (
                              <div
                                key={idx}
                                style={{
                                  border: '1px solid #e5e7eb',
                                  borderRadius: 8,
                                  padding: 12,
                                  background: '#fafafa',
                                  display: 'grid',
                                  gridTemplateColumns: '1fr 1fr auto',
                                  gap: 10,
                                  alignItems: 'start',
                                }}
                              >
                                <input
                                  className="form-control"
                                  placeholder="Full Name (e.g. Rajesh Patel)"
                                  value={member.name || ''}
                                  onChange={(e) => {
                                    const next = [...(formState.sections?.team || [])];
                                    next[idx] = { ...next[idx], name: e.target.value };
                                    updateSections({ team: next });
                                  }}
                                />
                                <input
                                  className="form-control"
                                  placeholder="Position / Role (e.g. Founder & Managing Director)"
                                  value={member.position || ''}
                                  onChange={(e) => {
                                    const next = [...(formState.sections?.team || [])];
                                    next[idx] = { ...next[idx], position: e.target.value };
                                    updateSections({ team: next });
                                  }}
                                />
                                <button
                                  type="button"
                                  className="btn btn-danger btn-sm"
                                  onClick={() => {
                                    const next = (formState.sections?.team || []).filter((_: any, i: number) => i !== idx);
                                    updateSections({ team: next });
                                  }}
                                >
                                  Remove
                                </button>
                                <input
                                  className="form-control"
                                  style={{ gridColumn: '1 / -1' }}
                                  placeholder="Short Bio / Responsibility (optional)"
                                  value={member.bio || ''}
                                  onChange={(e) => {
                                    const next = [...(formState.sections?.team || [])];
                                    next[idx] = { ...next[idx], bio: e.target.value };
                                    updateSections({ team: next });
                                  }}
                                />
                                <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                                  {member.photo ? (
                                    <img
                                      src={member.photo}
                                      alt={member.name || 'Team member'}
                                      style={{
                                        width: 44,
                                        height: 44,
                                        borderRadius: '50%',
                                        objectFit: 'cover',
                                        border: '2px solid #C5A46D',
                                        flexShrink: 0,
                                      }}
                                    />
                                  ) : null}
                                  <input
                                    className="form-control"
                                    style={{ flex: 1, minWidth: 200 }}
                                    placeholder="Photo URL (e.g. /images/team-1.jpg) or upload below"
                                    value={member.photo || ''}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.team || [])];
                                      next[idx] = { ...next[idx], photo: e.target.value };
                                      updateSections({ team: next });
                                    }}
                                  />
                                  <label
                                    className="btn btn-secondary btn-sm"
                                    style={{ cursor: 'pointer', margin: 0, whiteSpace: 'nowrap' }}
                                  >
                                    Upload Photo
                                    <input
                                      type="file"
                                      accept="image/*"
                                      style={{ display: 'none' }}
                                      onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;
                                        const reader = new FileReader();
                                        reader.onload = () => {
                                          if (typeof reader.result === 'string') {
                                            const next = [...(formState.sections?.team || [])];
                                            next[idx] = { ...next[idx], photo: reader.result };
                                            updateSections({ team: next });
                                          }
                                        };
                                        reader.readAsDataURL(file);
                                      }}
                                    />
                                  </label>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {effectivePageKey === 'process' && (
                    <>
                      <div className="form-group full">
                        <label>Facility Section Heading</label>
                        <input
                          className="form-control"
                          value={formState.sections?.facilityTitle || ''}
                          onChange={(e) => updateSections({ facilityTitle: e.target.value })}
                        />
                      </div>
                      <div className="form-group full">
                        <label>Facility Overview Paragraph</label>
                        <textarea
                          rows={3}
                          className="form-control"
                          value={formState.sections?.facilityBody || ''}
                          onChange={(e) => updateSections({ facilityBody: e.target.value })}
                        />
                      </div>

                      <div className="admin-form-section">
                        <div className="admin-form-section-head">
                          <h3>7-Stage Factory &amp; Processing Workflow</h3>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                            onClick={() =>
                              updateSections({
                                stages: [
                                  ...(formState.sections?.stages || []),
                                  {
                                    num: String(
                                      (formState.sections?.stages?.length || 0) + 1
                                    ).padStart(2, '0'),
                                    title: 'New Stage',
                                    unitTag: 'Processing Unit',
                                    image: '/images/process/plant-lakota.jpg',
                                    imageAlt: 'Processing stage photo',
                                    detail: '',
                                    checks: [],
                                  },
                                ],
                              })
                            }
                          >
                            <Plus size={14} /> Add Stage
                          </button>
                        </div>

                        <div className="admin-row-editor">
                          {(formState.sections?.stages || []).map((st: any, idx: number) => (
                            <div key={idx} className="admin-stage-card">
                              <div className="form-grid">
                                <div className="form-group">
                                  <label>Stage # &amp; Title</label>
                                  <div style={{ display: 'flex', gap: 8 }}>
                                    <input
                                      className="form-control"
                                      style={{ width: 70 }}
                                      value={st.num || ''}
                                      onChange={(e) => {
                                        const next = [...(formState.sections?.stages || [])];
                                        next[idx] = { ...st, num: e.target.value };
                                        updateSections({ stages: next });
                                      }}
                                    />
                                    <input
                                      className="form-control"
                                      value={st.title || ''}
                                      onChange={(e) => {
                                        const next = [...(formState.sections?.stages || [])];
                                        next[idx] = { ...st, title: e.target.value };
                                        updateSections({ stages: next });
                                      }}
                                    />
                                  </div>
                                </div>
                                <div className="form-group">
                                  <label>Factory Photo Path</label>
                                  <div className="admin-image-preview-row">
                                    {st.image && (
                                      <img
                                        src={st.image}
                                        alt={st.title}
                                        className="admin-thumb"
                                      />
                                    )}
                                    <input
                                      className="form-control"
                                      value={st.image || ''}
                                      onChange={(e) => {
                                        const next = [...(formState.sections?.stages || [])];
                                        next[idx] = { ...st, image: e.target.value };
                                        updateSections({ stages: next });
                                      }}
                                    />
                                  </div>
                                </div>
                                <div className="form-group">
                                  <label>Unit Tag</label>
                                  <input
                                    className="form-control"
                                    value={st.unitTag || ''}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.stages || [])];
                                      next[idx] = { ...st, unitTag: e.target.value };
                                      updateSections({ stages: next });
                                    }}
                                  />
                                </div>
                                <div className="form-group">
                                  <label>Control Checks (comma-separated)</label>
                                  <input
                                    className="form-control"
                                    value={Array.isArray(st.checks) ? st.checks.join(', ') : ''}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.stages || [])];
                                      next[idx] = {
                                        ...st,
                                        checks: e.target.value
                                          .split(',')
                                          .map((s) => s.trim())
                                          .filter(Boolean),
                                      };
                                      updateSections({ stages: next });
                                    }}
                                  />
                                </div>
                                <div className="form-group full">
                                  <label>Stage Description</label>
                                  <textarea
                                    rows={2}
                                    className="form-control"
                                    value={st.detail || ''}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.stages || [])];
                                      next[idx] = { ...st, detail: e.target.value };
                                      updateSections({ stages: next });
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {effectivePageKey === 'quality' && (
                    <>
                      <div className="form-group full">
                        <label>Quality Philosophy Heading</label>
                        <input
                          className="form-control"
                          value={formState.sections?.philosophyTitle || ''}
                          onChange={(e) => updateSections({ philosophyTitle: e.target.value })}
                        />
                      </div>
                      <div className="form-group full">
                        <label>Quality Philosophy Body</label>
                        <textarea
                          rows={3}
                          className="form-control"
                          value={formState.sections?.philosophyBody || ''}
                          onChange={(e) => updateSections({ philosophyBody: e.target.value })}
                        />
                      </div>

                      <div className="admin-form-section">
                        <div className="admin-form-section-head">
                          <h3>Certificate of Analysis (COA) &amp; Lab Testing Photos</h3>
                        </div>
                        <div className="form-grid">
                          <div className="form-group">
                            <label>COA Section Heading</label>
                            <input
                              className="form-control"
                              value={formState.sections?.coaHeading || ''}
                              onChange={(e) => updateSections({ coaHeading: e.target.value })}
                            />
                          </div>
                          <div className="form-group">
                            <label>COA Document Photo Path</label>
                            <div className="admin-image-preview-row">
                              {formState.sections?.coaImage && (
                                <img
                                  src={formState.sections.coaImage}
                                  alt="COA"
                                  className="admin-thumb"
                                />
                              )}
                              <input
                                className="form-control"
                                value={formState.sections?.coaImage || ''}
                                onChange={(e) => updateSections({ coaImage: e.target.value })}
                              />
                            </div>
                          </div>
                          <div className="form-group full">
                            <label>COA Subtitle</label>
                            <textarea
                              rows={2}
                              className="form-control"
                              value={formState.sections?.coaSubtitle || ''}
                              onChange={(e) => updateSections({ coaSubtitle: e.target.value })}
                            />
                          </div>
                        </div>

                        <div className="admin-row-editor" style={{ marginTop: 14 }}>
                          {(formState.sections?.labTests || []).map((lab: any, idx: number) => (
                            <div key={idx} className="admin-stage-card">
                              <div className="form-grid">
                                <div className="form-group">
                                  <label>Lab Card Badge</label>
                                  <input
                                    className="form-control"
                                    value={lab.badge || ''}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.labTests || [])];
                                      next[idx] = { ...lab, badge: e.target.value };
                                      updateSections({ labTests: next });
                                    }}
                                  />
                                </div>
                                <div className="form-group">
                                  <label>Lab Photo Path</label>
                                  <div className="admin-image-preview-row">
                                    {lab.image && (
                                      <img
                                        src={lab.image}
                                        alt={lab.title}
                                        className="admin-thumb"
                                      />
                                    )}
                                    <input
                                      className="form-control"
                                      value={lab.image || ''}
                                      onChange={(e) => {
                                        const next = [...(formState.sections?.labTests || [])];
                                        next[idx] = { ...lab, image: e.target.value };
                                        updateSections({ labTests: next });
                                      }}
                                    />
                                  </div>
                                </div>
                                <div className="form-group full">
                                  <label>Lab Card Title</label>
                                  <input
                                    className="form-control"
                                    value={lab.title || ''}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.labTests || [])];
                                      next[idx] = { ...lab, title: e.target.value };
                                      updateSections({ labTests: next });
                                    }}
                                  />
                                </div>
                                <div className="form-group full">
                                  <label>Description</label>
                                  <textarea
                                    rows={2}
                                    className="form-control"
                                    value={lab.description || ''}
                                    onChange={(e) => {
                                      const next = [...(formState.sections?.labTests || [])];
                                      next[idx] = { ...lab, description: e.target.value };
                                      updateSections({ labTests: next });
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {effectivePageKey === 'settings' && (
                    <>
                      <div className="form-group">
                        <label>Export Desk Email</label>
                        <input
                          className="form-control"
                          value={formState.sections?.email || ''}
                          onChange={(e) => updateSections({ email: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Phone / Contact Number</label>
                        <input
                          className="form-control"
                          value={formState.sections?.phone || ''}
                          onChange={(e) => updateSections({ phone: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Location Label</label>
                        <input
                          className="form-control"
                          value={formState.sections?.location || ''}
                          onChange={(e) => updateSections({ location: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>WhatsApp URL</label>
                        <input
                          className="form-control"
                          value={formState.sections?.whatsappUrl || ''}
                          onChange={(e) => updateSections({ whatsappUrl: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>LinkedIn URL</label>
                        <input
                          className="form-control"
                          value={formState.sections?.linkedinUrl || ''}
                          onChange={(e) => updateSections({ linkedinUrl: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Instagram URL</label>
                        <input
                          className="form-control"
                          value={formState.sections?.instagramUrl || ''}
                          onChange={(e) => updateSections({ instagramUrl: e.target.value })}
                        />
                      </div>
                      <div className="form-group">
                        <label>Facebook URL</label>
                        <input
                          className="form-control"
                          value={formState.sections?.facebookUrl || ''}
                          onChange={(e) => updateSections({ facebookUrl: e.target.value })}
                        />
                      </div>
                      <div className="form-group full">
                        <label>Footer Tagline</label>
                        <textarea
                          rows={2}
                          className="form-control"
                          value={formState.sections?.footerTagline || ''}
                          onChange={(e) => updateSections({ footerTagline: e.target.value })}
                        />
                      </div>
                    </>
                  )}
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
                  <div className="form-group">
                    <label>Cover Image Path</label>
                    <input
                      className="form-control"
                      value={formState.image || '/images/hero-spices.jpg'}
                      onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Read Time</label>
                    <input
                      className="form-control"
                      value={formState.readTime || '4 min read'}
                      onChange={(e) => setFormState({ ...formState, readTime: e.target.value })}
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

              <div
                className="form-group full"
                style={{ display: 'flex', flexDirection: 'row', gap: 12, marginTop: 6 }}
              >
                <button type="submit" className="btn btn-primary">
                  Save &amp; Publish Changes
                </button>
                {!PAGE_SHORTCUT_MAP[activeTab] && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setEditing(null)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* TABLE VIEWS */}
        {activeTab !== 'dashboard' && !PAGE_SHORTCUT_MAP[activeTab] && !editing && (
          <div className="admin-panel-card">
            <div className="admin-toolbar">
              <div className="admin-search-wrap">
                <Search size={16} />
                <input
                  type="search"
                  className="form-control"
                  placeholder={`Search ${ALL_TABS.find((t) => t.key === activeTab)?.label || ''}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {activeTab === 'products' && (
                <div className="admin-filter-pills">
                  <button
                    type="button"
                    className={`btn ${categoryFilter === '' ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                    onClick={() => setCategoryFilter('')}
                  >
                    All ({items.length})
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id || cat.slug}
                      type="button"
                      className={`btn ${categoryFilter === cat.slug ? 'btn-primary' : 'btn-outline'}`}
                      style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                      onClick={() => setCategoryFilter(cat.slug)}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              )}

              {activeTab === 'inquiries' && (
                <div className="admin-filter-pills">
                  {['', 'new', 'reviewed', 'quoted', 'archived'].map((st) => (
                    <button
                      key={st || 'all'}
                      type="button"
                      className={`btn ${inquiryStatusFilter === st ? 'btn-primary' : 'btn-outline'}`}
                      style={{ padding: '7px 14px', fontSize: '0.8rem', textTransform: 'capitalize' }}
                      onClick={() => setInquiryStatusFilter(st)}
                    >
                      {st || 'All'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title / Name</th>
                    <th>Details</th>
                    {activeTab === 'products' && <th>Status</th>}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="admin-cell-main">
                          {activeTab === 'products' && item.image && (
                            <img src={item.image} alt={item.name} className="admin-thumb" />
                          )}
                          <div>
                            <strong>
                              {item.name ||
                                item.title ||
                                item.question ||
                                item.topic ||
                                item.pagePath ||
                                item.pageKey ||
                                `${item.fullName} (${item.companyName})`}
                            </strong>
                            {item.slug && <div className="admin-subtext">/{item.slug}</div>}
                            {activeTab === 'products' && item.category && (
                              <span
                                className="badge badge-category"
                                style={{ marginTop: 4 }}
                              >
                                {item.category}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>
                        {activeTab === 'inquiries' ? (
                          <div>
                            <div>
                              {item.businessEmail} · {item.country} · {item.phoneWhatsapp}
                            </div>
                            <div style={{ marginTop: 3 }}>
                              <strong>{item.productInterestedIn}</strong> — Qty:{' '}
                              {item.requiredQuantity}
                            </div>
                            {item.message && (
                              <div className="admin-subtext">{item.message}</div>
                            )}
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

                      {activeTab === 'products' && (
                        <td>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                            <button
                              type="button"
                              onClick={() => handleQuickProductToggle(item, 'isActive')}
                              className={`badge ${
                                item.isActive !== false ? 'badge-active' : 'badge-inactive'
                              }`}
                              style={{
                                border: '1px solid currentColor',
                                borderColor: item.isActive !== false ? 'rgba(22, 101, 52, 0.22)' : 'rgba(107, 114, 128, 0.22)',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                width: 'fit-content',
                                whiteSpace: 'nowrap',
                                padding: '5px 10px',
                                borderRadius: 999,
                                fontSize: '0.75rem',
                                fontWeight: 600,
                              }}
                            >
                              <span
                                style={{
                                  width: 6,
                                  height: 6,
                                  borderRadius: '50%',
                                  backgroundColor: 'currentColor',
                                  flexShrink: 0,
                                }}
                              />
                              {item.isActive !== false ? 'Active' : 'Hidden'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleQuickProductToggle(item, 'isFeatured')}
                              className={`badge ${
                                item.isFeatured ? 'badge-featured' : 'badge-inactive'
                              }`}
                              style={{
                                border: '1px solid currentColor',
                                borderColor: item.isFeatured ? 'rgba(180, 83, 9, 0.25)' : 'rgba(107, 114, 128, 0.22)',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                width: 'fit-content',
                                whiteSpace: 'nowrap',
                                padding: '5px 10px',
                                borderRadius: 999,
                                fontSize: '0.75rem',
                                fontWeight: 600,
                              }}
                            >
                              <span
                                style={{
                                  width: 6,
                                  height: 6,
                                  borderRadius: '50%',
                                  backgroundColor: 'currentColor',
                                  flexShrink: 0,
                                }}
                              />
                              {item.isFeatured ? 'Home Featured' : 'Not Featured'}
                            </button>
                          </div>
                        </td>
                      )}

                      <td style={{ whiteSpace: 'nowrap' }}>
                        {activeTab === 'inquiries' ? (
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <select
                              className="form-control"
                              style={{ padding: '6px 10px', width: 'auto' }}
                              value={item.status}
                              onChange={async (e) => {
                                await api.adminUpdate('inquiries', item.id, {
                                  status: e.target.value,
                                });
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
                  {filteredItems.length === 0 && (
                    <tr>
                      <td colSpan={activeTab === 'products' ? 4 : 3}>No records found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
