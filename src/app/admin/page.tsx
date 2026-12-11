'use client';

import { useState, useEffect, type FormEvent } from 'react';
import {
  Lock,
  LogOut,
  Inbox,
  FileText,
  Instagram,
  BarChart3,
  Settings,
  Bell,
  Plus,
  Trash2,
  Star,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ARTICLES } from '@/data/resources';
import { INSTAGRAM_POSTS, SITE } from '@/data/site';

type Tab = 'overview' | 'enquiries' | 'content' | 'instagram' | 'analytics' | 'notifications' | 'settings';

interface DemoEnquiry {
  id: string;
  name: string;
  email: string;
  category: string;
  preferredMethod: string;
  status: 'Pending' | 'Reviewed' | 'Stage 2 Sent';
  note: string;
  date: string;
}

const INITIAL_ENQUIRIES: DemoEnquiry[] = [
  {
    id: 'SAMPLE-101',
    name: 'Sample Visitor A',
    email: 'visitor-a@example.com',
    category: '1:1 Individual Counselling',
    preferredMethod: 'Email',
    status: 'Pending',
    note: 'Asked about evening online availability.',
    date: 'Sample · Dec 2026',
  },
  {
    id: 'SAMPLE-102',
    name: 'Sample Parent B',
    email: 'parent-b@example.com',
    category: 'Child-Focused Support',
    preferredMethod: 'Phone Call',
    status: 'Reviewed',
    note: 'Initial parent intro call scheduled.',
    date: 'Sample · Dec 2026',
  },
  {
    id: 'SAMPLE-103',
    name: 'Sample Visitor C',
    email: 'visitor-c@example.com',
    category: 'Accessible Mentoring',
    preferredMethod: 'Instagram DM',
    status: 'Stage 2 Sent',
    note: 'Sent Stage 2 Google Form after initial fit check.',
    date: 'Sample · Dec 2026',
  },
];

export default function AdminDashboardPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('overview');

  // Demo state for enquiries, articles, and Instagram
  const [enquiries, setEnquiries] = useState<DemoEnquiry[]>(INITIAL_ENQUIRIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const [articles, setArticles] = useState(
    ARTICLES.map((a) => ({ ...a, published: true })),
  );
  const [newArticleTitle, setNewArticleTitle] = useState('');
  const [newArticleCategory, setNewArticleCategory] = useState('Mental Wellbeing');

  const [igPosts, setIgPosts] = useState(
    INSTAGRAM_POSTS.map((p, idx) => ({ ...p, featured: idx < 4 })),
  );
  const [newIgTitle, setNewIgTitle] = useState('');
  const [newIgUrl, setNewIgUrl] = useState('');

  useEffect(() => {
    fetch('/api/admin/auth')
      .then((r) => r.json())
      .then((d) => setAuthenticated(Boolean(d.authenticated)))
      .catch(() => setAuthenticated(false))
      .finally(() => setCheckingAuth(false));
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    if (res.ok) {
      setAuthenticated(true);
      setPasscode('');
    } else {
      setAuthError('Invalid demo passcode.');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
  };

  const filteredEnquiries = enquiries.filter((item) => {
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.note.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (checkingAuth) {
    return (
      <section className="section">
        <div className="wrap" style={{ maxWidth: '520px' }}>
          <p>Checking admin session...</p>
        </div>
      </section>
    );
  }

  if (!authenticated) {
    return (
      <>
        <section className="page-hero">
          <div className="wrap">
            <Breadcrumbs items={[{ label: 'Admin Dashboard' }]} />
            <span className="badge demo" style={{ marginBottom: '10px' }}>
              Protected Practice Admin · Demo Environment
            </span>
            <h1>Admin Sign In</h1>
            <p>
              Sign in with the practice administrator passcode. Public registration is disabled. No
              clinical records or therapy notes are stored in this dashboard.
            </p>
          </div>
        </section>

        <section className="section white">
          <div className="wrap" style={{ maxWidth: '480px' }}>
            <form className="card form-grid" onSubmit={handleLogin}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lock size={18} style={{ color: 'var(--green)' }} aria-hidden="true" />
                <h2 style={{ fontSize: '22px' }}>Administrator Access</h2>
              </div>

              <div className="field">
                <label htmlFor="admin-passcode">Passcode</label>
                <input
                  id="admin-passcode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter demo passcode"
                  required
                />
              </div>

              {authError && <div className="field-error">{authError}</div>}

              <button type="submit" className="btn">
                Sign In to Admin Dashboard
              </button>

              <p style={{ fontSize: '12.5px', color: 'var(--muted)', margin: 0 }}>
                Demo passcode for client walkthrough: <code>ListeningRoom2026!</code> (override via{' '}
                <code>ADMIN_DEMO_PASSCODE</code> env var).
              </p>
            </form>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div>
              <span className="badge demo" style={{ marginBottom: '8px' }}>
                Demo Mode · Sample Operational Data Only (No Clinical Records)
              </span>
              <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>The Listening Room · Admin</h1>
            </div>
            <button type="button" className="btn light sm" onClick={handleLogout}>
              <LogOut size={15} aria-hidden="true" /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div
            role="tablist"
            aria-label="Admin sections"
            style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}
          >
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'enquiries', label: 'Enquiries', icon: Inbox },
              { id: 'content', label: 'Articles & SEO', icon: FileText },
              { id: 'instagram', label: 'Instagram Gallery', icon: Instagram },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 },
              { id: 'notifications', label: 'Notifications', icon: Bell },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`btn sm ${active ? '' : 'light'}`}
                  onClick={() => setTab(item.id as Tab)}
                >
                  <Icon size={14} aria-hidden="true" /> {item.label}
                </button>
              );
            })}
          </div>

          {tab === 'overview' && (
            <div style={{ display: 'grid', gap: '24px' }}>
              <div className="cards-3">
                <div className="card">
                  <span className="eyebrow">Sample Enquiries</span>
                  <h2 style={{ fontSize: '38px', margin: '10px 0 4px' }}>{enquiries.length}</h2>
                  <p>{enquiries.filter((e) => e.status === 'Pending').length} pending review</p>
                </div>
                <div className="card">
                  <span className="eyebrow">Published Articles</span>
                  <h2 style={{ fontSize: '38px', margin: '10px 0 4px' }}>
                    {articles.filter((a) => a.published).length}
                  </h2>
                  <p>{articles.length} total in Resource Centre</p>
                </div>
                <div className="card">
                  <span className="eyebrow">Featured Instagram Posts</span>
                  <h2 style={{ fontSize: '38px', margin: '10px 0 4px' }}>
                    {igPosts.filter((p) => p.featured).length}
                  </h2>
                  <p>{igPosts.length} approved local assets</p>
                </div>
              </div>

              <div className="card" style={{ background: 'var(--sage-soft)' }}>
                <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>
                  Privacy &amp; Security Boundary
                </h2>
                <p style={{ color: 'var(--muted)', margin: 0 }}>
                  This dashboard manages marketing content, Instagram highlights, and Stage 1
                  enquiries only. Patient records, session notes, and Stage 2 clinical intake forms
                  remain outside this web dashboard.
                </p>
              </div>
            </div>
          )}

          {tab === 'enquiries' && (
            <div className="card" style={{ gap: '18px' }}>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                }}
              >
                <input
                  type="search"
                  aria-label="Search sample enquiries"
                  placeholder="Search by name or admin note..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                    minWidth: '240px',
                  }}
                />
                <select
                  aria-label="Filter enquiries by category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                  }}
                >
                  <option value="All">All Categories</option>
                  <option value="1:1 Individual Counselling">1:1 Individual Counselling</option>
                  <option value="Child-Focused Support">Child-Focused Support</option>
                  <option value="Accessible Mentoring">Accessible Mentoring</option>
                </select>
              </div>

              <div style={{ display: 'grid', gap: '12px' }}>
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    style={{
                      border: '1px solid var(--line)',
                      borderRadius: '16px',
                      padding: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <strong>{enq.name}</strong> ·{' '}
                      <span style={{ color: 'var(--muted)', fontSize: '13.5px' }}>
                        {enq.category} ({enq.preferredMethod})
                      </span>
                      <p style={{ margin: '4px 0 0', fontSize: '13.5px', color: 'var(--muted)' }}>
                        Admin note (non-clinical): {enq.note}
                      </p>
                    </div>
                    <select
                      aria-label={`Status for ${enq.name}`}
                      value={enq.status}
                      onChange={(e) =>
                        setEnquiries((prev) =>
                          prev.map((item) =>
                            item.id === enq.id
                              ? { ...item, status: e.target.value as DemoEnquiry['status'] }
                              : item,
                          ),
                        )
                      }
                      style={{
                        padding: '8px 12px',
                        borderRadius: '9999px',
                        border: '1px solid var(--line)',
                        background: 'var(--sage-soft)',
                      }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Reviewed">Reviewed</option>
                      <option value="Stage 2 Sent">Stage 2 Sent</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'content' && (
            <div className="card" style={{ gap: '20px' }}>
              <h2 style={{ fontSize: '24px' }}>Resource Articles (Demo Session State)</h2>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="New draft article title..."
                  value={newArticleTitle}
                  onChange={(e) => setNewArticleTitle(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: '220px',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                  }}
                />
                <select
                  value={newArticleCategory}
                  onChange={(e) => setNewArticleCategory(e.target.value)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                  }}
                >
                  <option value="Mental Wellbeing">Mental Wellbeing</option>
                  <option value="Self-Compassion">Self-Compassion</option>
                  <option value="Relationships & Boundaries">Relationships &amp; Boundaries</option>
                </select>
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => {
                    if (!newArticleTitle.trim()) return;
                    setArticles((prev) => [
                      {
                        ...prev[0],
                        slug: `draft-${Date.now()}`,
                        title: newArticleTitle.trim(),
                        category: newArticleCategory as (typeof ARTICLES)[number]['category'],
                        published: false,
                      },
                      ...prev,
                    ]);
                    setNewArticleTitle('');
                  }}
                >
                  <Plus size={15} aria-hidden="true" /> Add Draft
                </button>
              </div>

              <div style={{ display: 'grid', gap: '10px' }}>
                {articles.map((article) => (
                  <div
                    key={article.slug}
                    style={{
                      border: '1px solid var(--line)',
                      borderRadius: '14px',
                      padding: '14px 16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <strong>{article.title}</strong>
                      <div style={{ fontSize: '12.5px', color: 'var(--muted)' }}>
                        {article.category} · {article.readingTime}
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`btn sm ${article.published ? '' : 'light'}`}
                      onClick={() =>
                        setArticles((prev) =>
                          prev.map((a) =>
                            a.slug === article.slug ? { ...a, published: !a.published } : a,
                          ),
                        )
                      }
                    >
                      {article.published ? 'Published' : 'Draft (Click to Publish)'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'instagram' && (
            <div className="card" style={{ gap: '20px' }}>
              <h2 style={{ fontSize: '24px' }}>Curated Instagram Gallery Manager</h2>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="Approved post title..."
                  value={newIgTitle}
                  onChange={(e) => setNewIgTitle(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: '200px',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                  }}
                />
                <input
                  type="url"
                  placeholder="https://www.instagram.com/the.listening.room__/..."
                  value={newIgUrl}
                  onChange={(e) => setNewIgUrl(e.target.value)}
                  style={{
                    flex: 1,
                    minWidth: '240px',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--line)',
                  }}
                />
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => {
                    if (!newIgTitle.trim() || !newIgUrl.trim()) return;
                    setIgPosts((prev) => [
                      {
                        id: `custom-${Date.now()}`,
                        title: newIgTitle.trim(),
                        category: 'Featured',
                        image: '/assets/brand/you-are-heard-here.jpg',
                        alt: newIgTitle.trim(),
                        url: newIgUrl.trim(),
                        featured: true,
                      },
                      ...prev,
                    ]);
                    setNewIgTitle('');
                    setNewIgUrl('');
                  }}
                >
                  <Plus size={15} aria-hidden="true" /> Add Post
                </button>
              </div>

              <div style={{ display: 'grid', gap: '10px' }}>
                {igPosts.map((post) => (
                  <div
                    key={post.id}
                    style={{
                      border: '1px solid var(--line)',
                      borderRadius: '14px',
                      padding: '14px 16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <strong>{post.title}</strong>
                      <div style={{ fontSize: '12.5px', color: 'var(--muted)' }}>
                        {post.category} · {post.url}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className={`btn sm ${post.featured ? '' : 'light'}`}
                        onClick={() =>
                          setIgPosts((prev) =>
                            prev.map((p) =>
                              p.id === post.id ? { ...p, featured: !p.featured } : p,
                            ),
                          )
                        }
                      >
                        <Star size={14} aria-hidden="true" />{' '}
                        {post.featured ? 'Featured' : 'Feature'}
                      </button>
                      <button
                        type="button"
                        className="btn light sm"
                        aria-label={`Remove ${post.title}`}
                        onClick={() =>
                          setIgPosts((prev) => prev.filter((p) => p.id !== post.id))
                        }
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'analytics' && (
            <div className="card" style={{ gap: '18px' }}>
              <span className="badge pending" style={{ alignSelf: 'start' }}>
                Requires Privacy-Conscious Provider (e.g. Plausible / Umami)
              </span>
              <h2 style={{ fontSize: '24px' }}>Website Analytics Architecture</h2>
              <p style={{ color: 'var(--muted)', margin: 0 }}>
                No live analytics tracker is enabled yet, and no visitor counts are fabricated here.
                Once a privacy-conscious provider is connected with appropriate consent controls,
                this view tracks aggregate page visits, top service pages, resource reads, booking
                CTA clicks, and mobile vs. desktop split — never private enquiry contents.
              </p>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="card" style={{ gap: '16px' }}>
              <span className="badge pending" style={{ alignSelf: 'start' }}>
                Requires Email Provider (e.g. Resend) + Client Template Approval
              </span>
              <h2 style={{ fontSize: '24px' }}>Automated Notification Templates</h2>
              <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--muted)', display: 'grid', gap: '8px' }}>
                <li>Enquiry acknowledgement (Stage 1 confirmation, non-clinical)</li>
                <li>Session booking confirmation &amp; timezone summary</li>
                <li>Appointment reminder (24h prior, no sensitive clinical text)</li>
                <li>Rescheduling &amp; cancellation confirmation</li>
                <li>Admin new-enquiry alert to practitioner email</li>
              </ul>
            </div>
          )}

          {tab === 'settings' && (
            <div className="card" style={{ gap: '12px' }}>
              <h2 style={{ fontSize: '24px' }}>Practice Configuration Summary</h2>
              <div style={{ fontSize: '14.5px', color: 'var(--muted)', display: 'grid', gap: '8px' }}>
                <div>
                  <strong>Configured Site URL:</strong> {SITE.url}
                </div>
                <div>
                  <strong>Email (pending approval):</strong> {SITE.email}
                </div>
                <div>
                  <strong>Phone (pending approval):</strong> {SITE.phone}
                </div>
                <div>
                  <strong>Stage 2 Intake Form:</strong> {SITE.bookingFormUrl}
                </div>
                <div>
                  <strong>Instagram:</strong> {SITE.instagramUrl}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
