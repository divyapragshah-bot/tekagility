import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Calendar, Clock, ArrowRight, Search, Tag } from 'lucide-react'
import GridGlowBackground from '../components/ui/GridGlowBackground.jsx'

const categories = ['All', 'AI & ML', 'Cybersecurity', 'Cloud', 'BFSI', 'DPDP', 'Quantum', 'Digital Transformation']

const posts = [
  { slug: 'what-is-ai-powered-soc', title: 'What is an AI-Powered SOC? The Future of Security Operations', category: 'Cybersecurity', date: 'Dec 10, 2024', readTime: '8 min', color: '#00FF88',
    excerpt: 'Traditional SOCs are overwhelmed by alert volumes. Discover how AI transforms security operations with real-time threat detection, automated triage, and intelligent response.',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=300&fit=crop', featured: true },
  { slug: 'how-to-comply-with-dpdp-act', title: 'How to Comply with India\'s DPDP Act 2023: A Complete Guide', category: 'DPDP', date: 'Dec 5, 2024', readTime: '12 min', color: '#FFD700',
    excerpt: 'The Digital Personal Data Protection Act 2023 creates new obligations for every business processing Indian citizens\' data. Here\'s your complete compliance roadmap.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=300&fit=crop', featured: true },
  { slug: 'zero-trust-security-banks', title: 'Zero Trust Architecture for Indian Banks: Implementation Guide', category: 'Cybersecurity', date: 'Nov 28, 2024', readTime: '10 min', color: '#00FF88',
    excerpt: 'Zero Trust is no longer optional for RBI-regulated institutions. Learn how to implement a NIST-aligned Zero Trust framework across your banking infrastructure.',
    img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=300&fit=crop', featured: false },
  { slug: 'ai-revenue-engine-bfsi', title: 'How AI Revenue Engines Are Transforming BFSI Sales', category: 'AI & ML', date: 'Nov 20, 2024', readTime: '7 min', color: '#00D4FF',
    excerpt: 'Banks using AI-powered revenue engines are seeing 3x improvement in cross-sell rates and 40% higher lead conversion. Here\'s the technology making it possible.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=300&fit=crop', featured: false },
  { slug: 'cloud-migration-bfsi-checklist', title: 'Cloud Migration Checklist for BFSI: 50 Critical Checkpoints', category: 'Cloud', date: 'Nov 15, 2024', readTime: '15 min', color: '#7B2FBE',
    excerpt: 'Moving a bank or NBFC to cloud requires more than technical planning. Our 50-point checklist covers RBI compliance, data residency, security, and business continuity.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=300&fit=crop', featured: false },
  { slug: 'quantum-computing-banking', title: 'Quantum Computing: What Every Bank CTO Must Know', category: 'Quantum', date: 'Nov 8, 2024', readTime: '9 min', color: '#E040FB',
    excerpt: 'Quantum computers will break today\'s encryption within a decade. Here\'s how banking CTOs should prepare — now — with post-quantum cryptography.',
    img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=300&fit=crop', featured: false },
]

export default function BlogPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = posts.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  const featured = filtered.filter(p => p.featured)
  const regular = filtered.filter(p => !p.featured)

  return (
    <>
      <Helmet>
        <title>Blog & Insights | TekAgility Systems – AI, Cybersecurity, Cloud</title>
        <meta name="description" content="Expert insights on AI, cybersecurity, cloud, BFSI technology, DPDP compliance, and digital transformation from TekAgility Systems." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-center overflow-hidden pt-20" style={{ background: '#050510' }}>
        <div className="absolute inset-0"><GridGlowBackground backgroundColor="transparent" glowColors={['#00D4FF', '#7B2FBE']} glowCount={8}><div /></GridGlowBackground></div>
        <div className="relative z-10 container-tek px-6 lg:px-12 py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="tag-tek mb-6 mx-auto w-fit">Blog & Insights</div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 leading-tight">
              Intelligence <span className="gradient-text">Decoded</span>
            </h1>
            <p className="text-white/55 text-lg max-w-xl mx-auto mb-8">Expert analysis on AI, cybersecurity, cloud and digital transformation for enterprise decision-makers.</p>
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search articles..." className="w-full pl-12 pr-4 py-3.5 rounded-xl text-sm text-white placeholder-white/30 outline-none" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }} onFocus={e => e.target.style.borderColor = 'rgba(0,212,255,0.4)'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-pad" style={{ background: '#07071A' }}>
        <div className="container-tek px-6 lg:px-12">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all"
                style={activeCategory === cat
                  ? { background: 'rgba(0,212,255,0.15)', border: '1px solid rgba(0,212,255,0.4)', color: '#00D4FF' }
                  : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)' }
                }>
                {cat}
              </button>
            ))}
          </div>

          {/* Featured posts */}
          {featured.length > 0 && (
            <div className="grid lg:grid-cols-2 gap-6 mb-10">
              {featured.map((post, i) => (
                <motion.div key={post.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Link to={`/blog/${post.slug}`} className="block card-tek group overflow-hidden h-full"
                    onMouseEnter={e => e.currentTarget.style.borderColor = `${post.color}25`}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}>
                    <div className="relative h-48 -mx-7 -mt-7 mb-6 overflow-hidden rounded-t-xl">
                      <img src={post.img} alt={post.title} className="w-full h-full object-cover opacity-35 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500" />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(5,5,16,0.98) 100%)' }} />
                      <div className="absolute top-4 left-7">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono" style={{ background: `${post.color}18`, color: post.color, border: `1px solid ${post.color}25` }}>
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <h2 className="text-white font-bold text-lg mb-3 leading-snug group-hover:text-[#00D4FF] transition-colors">{post.title}</h2>
                    <p className="text-white/45 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-white/30">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-[#00D4FF] group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* Regular posts */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regular.map((post, i) => (
              <motion.div key={post.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Link to={`/blog/${post.slug}`} className="block card-tek group overflow-hidden h-full"
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${post.color}25`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}>
                  <div className="relative h-36 -mx-7 -mt-7 mb-5 overflow-hidden rounded-t-xl">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover opacity-30 group-hover:opacity-45 group-hover:scale-105 transition-all duration-500" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 20%, rgba(5,5,16,0.98) 100%)' }} />
                    <div className="absolute top-3 left-7">
                      <span className="px-2 py-0.5 rounded text-[9px] font-mono" style={{ background: `${post.color}18`, color: post.color, border: `1px solid ${post.color}22` }}>{post.category}</span>
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-sm mb-2 leading-snug group-hover:text-[#00D4FF] transition-colors">{post.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-white/25">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-white/30">No articles found matching your search.</div>
          )}
        </div>
      </section>
    </>
  )
}
