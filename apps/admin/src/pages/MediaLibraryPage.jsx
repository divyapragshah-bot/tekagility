// MediaLibraryPage.jsx
import { useState } from 'react'
import { Image, File, Upload, Trash2, Search, Grid, List } from 'lucide-react'

const mediaItems = [
  { id: 1, name: 'hero-banner.jpg', type: 'image', size: '245 KB', date: '2024-12-10', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=120&fit=crop' },
  { id: 2, name: 'ai-solutions.jpg', type: 'image', size: '312 KB', date: '2024-12-08', url: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=200&h=120&fit=crop' },
  { id: 3, name: 'cybersecurity.jpg', type: 'image', size: '198 KB', date: '2024-12-05', url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=200&h=120&fit=crop' },
  { id: 4, name: 'cloud-solutions.jpg', type: 'image', size: '278 KB', date: '2024-12-01', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&h=120&fit=crop' },
  { id: 5, name: 'dpdp-whitepaper.pdf', type: 'pdf', size: '1.2 MB', date: '2024-11-28', url: '' },
  { id: 6, name: 'tekagility-logo.svg', type: 'svg', size: '12 KB', date: '2024-11-20', url: '' },
  { id: 7, name: 'bfsi-casestudy.pdf', type: 'pdf', size: '2.4 MB', date: '2024-11-15', url: '' },
  { id: 8, name: 'quantum-guide.pdf', type: 'pdf', size: '890 KB', date: '2024-11-10', url: '' },
]

export default function MediaLibraryPage() {
  const [view, setView] = useState('grid')
  const [search, setSearch] = useState('')
  const filtered = mediaItems.filter(m => !search || m.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-bold text-white">Media Library</h1><p className="text-white/35 text-sm">{mediaItems.length} files</p></div>
        <button className="admin-btn admin-btn-primary text-xs"><Upload className="w-3.5 h-3.5" /> Upload</button>
      </div>
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/25" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search files..." className="admin-input pl-9 text-xs" />
        </div>
        <div className="flex gap-1 bg-[#080812] border border-[#1A1A35] rounded-lg p-1">
          <button onClick={() => setView('grid')} className={`p-1.5 rounded ${view === 'grid' ? 'bg-[#0F0F24] text-white' : 'text-white/30'}`}><Grid className="w-3.5 h-3.5" /></button>
          <button onClick={() => setView('list')} className={`p-1.5 rounded ${view === 'list' ? 'bg-[#0F0F24] text-white' : 'text-white/30'}`}><List className="w-3.5 h-3.5" /></button>
        </div>
      </div>
      {view === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map(item => (
            <div key={item.id} className="admin-card p-2 group cursor-pointer">
              <div className="relative h-20 rounded-lg overflow-hidden mb-2 bg-[#080812]">
                {item.type === 'image' ? <img src={item.url} alt={item.name} className="w-full h-full object-cover" /> : (
                  <div className="w-full h-full flex items-center justify-center">
                    <File className="w-8 h-8 text-white/20" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="p-1 rounded bg-red-500/20 text-red-400 hover:bg-red-500/40"><Trash2 className="w-3 h-3" /></button>
                </div>
              </div>
              <div className="text-white/60 text-[9px] truncate">{item.name}</div>
              <div className="text-white/25 text-[9px]">{item.size}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="admin-card p-0 overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr>{['Name', 'Type', 'Size', 'Date', ''].map(h => <th key={h} className="text-left px-4 py-3 text-[10px] text-white/25 font-mono uppercase border-b border-[#1A1A35]">{h}</th>)}</tr></thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id} className="table-row">
                  <td className="px-4 py-3 flex items-center gap-2"><File className="w-3.5 h-3.5 text-white/25" /><span className="text-white/70 text-xs">{item.name}</span></td>
                  <td className="px-4 py-3 text-white/35 text-xs uppercase">{item.type}</td>
                  <td className="px-4 py-3 text-white/35 text-xs">{item.size}</td>
                  <td className="px-4 py-3 text-white/25 text-xs">{item.date}</td>
                  <td className="px-4 py-3"><button className="p-1.5 rounded hover:bg-red-500/10 text-white/25 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
