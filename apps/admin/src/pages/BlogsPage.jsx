import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Eye, Calendar, Tag, CheckCircle, Clock } from 'lucide-react'

const initialPosts = [
  { id: 1, title: 'What is an AI-Powered SOC?', category: 'Cybersecurity', status: 'published', author: 'Pragnesh Shah', date: '2024-12-10', views: 1240, slug: 'what-is-ai-powered-soc' },
  { id: 2, title: 'How to Comply with India\'s DPDP Act 2023', category: 'DPDP', status: 'published', author: 'Satish Kumar', date: '2024-12-05', views: 2810, slug: 'how-to-comply-with-dpdp-act' },
  { id: 3, title: 'Zero Trust Architecture for Indian Banks', category: 'Cybersecurity', status: 'published', author: 'Pragnesh Shah', date: '2024-11-28', views: 980, slug: 'zero-trust-banks' },
  { id: 4, title: 'Quantum Computing: What Every Bank CTO Must Know', category: 'Quantum', status: 'draft', author: 'Satish Kumar', date: '2024-12-11', views: 0, slug: 'quantum-computing-banking' },
  { id: 5, title: 'Cloud Migration Checklist for BFSI', category: 'Cloud', status: 'review', author: 'Pragnesh Shah', date: '2024-12-09', views: 0, slug: 'cloud-migration-bfsi' },
]

const statusBadge = (status) => {
  const map = { published: 'badge-green', draft: 'badge-blue', review: 'badge-yellow' }
  const icons = { published: CheckCircle, draft: Edit2, review: Clock }
  const Icon = icons[status]
  return (
    <span className={`admin-badge ${map[status]} flex items-center gap-1`}>
      <Icon className="w-2.5 h-2.5" /> {status}
    </span>
  )
}

const BLANK_POST = { title: '', category: 'Cybersecurity', status: 'draft', content: '', excerpt: '', author: 'Pragnesh Shah', metaTitle: '', metaDesc: '', slug: '' }

export default function BlogsPage() {
  const [posts, setPosts] = useState(initialPosts)
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null) // null | 'new' | post obj
  const [form, setForm] = useState(BLANK_POST)

  const filtered = posts.filter(p => !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))

  const openNew = () => { setForm(BLANK_POST); setEditing('new') }
  const openEdit = (post) => { setForm({ ...post, content: `# ${post.title}\n\nWrite your content here...`, excerpt: `Expert insights on ${post.category}...`, metaTitle: post.title, metaDesc: `Learn about ${post.title.toLowerCase()} from TekAgility Systems experts.` }); setEditing(post) }
  const closeEditor = () => { setEditing(null); setForm(BLANK_POST) }

  const handleSave = (status) => {
    const savedForm = { ...form, status, date: new Date().toISOString().slice(0, 10), views: editing === 'new' ? 0 : (editing.views || 0) }
    if (editing === 'new') {
      setPosts(ps => [{ ...savedForm, id: Date.now(), slug: form.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') }, ...ps])
    } else {
      setPosts(ps => ps.map(p => p.id === editing.id ? { ...p, ...savedForm } : p))
    }
    closeEditor()
  }

  const deletePost = (id) => { if (confirm('Delete this post?')) setPosts(ps => ps.filter(p => p.id !== id)) }

  if (editing !== null) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white">{editing === 'new' ? 'New Post' : 'Edit Post'}</h1>
            <p className="text-white/35 text-sm">Blog editor</p>
          </div>
          <div className="flex gap-3">
            <button onClick={closeEditor} className="admin-btn text-white/50 border border-[#1A1A35] text-xs">Cancel</button>
            <button onClick={() => handleSave('draft')} className="admin-btn text-white/60 border border-[#1A1A35] text-xs">Save Draft</button>
            <button onClick={() => handleSave('published')} className="admin-btn admin-btn-primary text-xs">Publish</button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Main editor */}
          <div className="lg:col-span-2 space-y-4">
            <div className="admin-card">
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                placeholder="Post title..." className="admin-input text-lg font-bold text-white mb-3" />
              <textarea value={form.content || ''} onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                placeholder="Write your content in Markdown..." rows={18}
                className="admin-input resize-none font-mono text-xs leading-relaxed" />
            </div>
            {/* SEO */}
            <div className="admin-card">
              <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#00D4FF]" /> SEO Settings
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] text-white/30 font-mono uppercase mb-1">Meta Title</label>
                  <input value={form.metaTitle || ''} onChange={e => setForm(f => ({ ...f, metaTitle: e.target.value }))} className="admin-input text-xs" placeholder="SEO title (50-60 chars)" />
                  <div className="text-[9px] text-white/20 mt-1">{(form.metaTitle || '').length}/60 chars</div>
                </div>
                <div>
                  <label className="block text-[10px] text-white/30 font-mono uppercase mb-1">Meta Description</label>
                  <textarea value={form.metaDesc || ''} onChange={e => setForm(f => ({ ...f, metaDesc: e.target.value }))} className="admin-input text-xs resize-none" rows={2} placeholder="SEO description (150-160 chars)" />
                  <div className="text-[9px] text-white/20 mt-1">{(form.metaDesc || '').length}/160 chars</div>
                </div>
                <div>
                  <label className="block text-[10px] text-white/30 font-mono uppercase mb-1">URL Slug</label>
                  <input value={form.slug || ''} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} className="admin-input text-xs font-mono" placeholder="url-slug" />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="admin-card">
              <h3 className="text-white font-semibold text-sm mb-4">Post Settings</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] text-white/30 font-mono uppercase mb-1">Category</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="admin-input text-xs">
                    {['AI & ML', 'Cybersecurity', 'Cloud', 'BFSI', 'DPDP', 'Quantum', 'Digital Transformation', 'GRC'].map(c => (
                      <option key={c} value={c} style={{ background: '#0F0F24' }}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-white/30 font-mono uppercase mb-1">Author</label>
                  <select value={form.author} onChange={e => setForm(f => ({ ...f, author: e.target.value }))} className="admin-input text-xs">
                    {['Pragnesh Shah', 'Satish Kumar', 'Hitesh Samvedi', 'Gaurang Gandhi'].map(a => (
                      <option key={a} value={a} style={{ background: '#0F0F24' }}>{a}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-white/30 font-mono uppercase mb-1">Excerpt</label>
                  <textarea value={form.excerpt || ''} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} className="admin-input text-xs resize-none" rows={3} placeholder="Short summary..." />
                </div>
              </div>
            </div>

            <div className="admin-card">
              <h3 className="text-white font-semibold text-sm mb-3">Featured Image</h3>
              <div className="border-2 border-dashed border-[#1A1A35] rounded-lg p-6 text-center hover:border-[#00D4FF]/30 transition-colors cursor-pointer">
                <div className="text-white/25 text-xs">Click to upload or drag & drop</div>
                <div className="text-white/15 text-[10px] mt-1">PNG, JPG up to 2MB</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Blog Manager</h1>
          <p className="text-white/35 text-sm">{posts.length} posts</p>
        </div>
        <button onClick={openNew} className="admin-btn admin-btn-primary text-xs">
          <Plus className="w-3.5 h-3.5" /> New Post
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts..." className="admin-input pl-9 text-xs" />
      </div>

      <div className="admin-card p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr>
              {['Title', 'Category', 'Author', 'Status', 'Views', 'Date', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[10px] text-white/25 font-mono uppercase tracking-wider border-b border-[#1A1A35]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(post => (
              <tr key={post.id} className="table-row">
                <td className="px-4 py-3">
                  <div className="text-white text-xs font-medium max-w-xs truncate">{post.title}</div>
                  <div className="text-white/25 text-[10px] font-mono">/{post.slug}</div>
                </td>
                <td className="px-4 py-3 text-white/50 text-xs">{post.category}</td>
                <td className="px-4 py-3 text-white/40 text-xs">{post.author.split(' ')[0]}</td>
                <td className="px-4 py-3">{statusBadge(post.status)}</td>
                <td className="px-4 py-3 text-white/40 text-xs font-mono">{post.views.toLocaleString()}</td>
                <td className="px-4 py-3 text-white/30 text-xs">{post.date}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(post)} className="p-1.5 rounded hover:bg-[#00D4FF]/10 text-white/30 hover:text-[#00D4FF] transition-colors">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded hover:bg-[#7B2FBE]/10 text-white/30 hover:text-[#7B2FBE] transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                    </a>
                    <button onClick={() => deletePost(post.id)} className="p-1.5 rounded hover:bg-red-500/10 text-white/30 hover:text-red-400 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
