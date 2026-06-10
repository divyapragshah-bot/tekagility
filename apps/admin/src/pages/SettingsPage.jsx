import { useState } from 'react'
import { Save, Mail, Globe, Shield, Bell, Key, Database } from 'lucide-react'

const tabs = [
  { id: 'general', label: 'General', icon: Globe },
  { id: 'email', label: 'Email / SMTP', icon: Mail },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'api', label: 'API Keys', icon: Key },
]

function Section({ title, desc, children }) {
  return (
    <div className="admin-card mb-5">
      <div className="mb-5 pb-4 border-b border-[#1A1A35]">
        <h3 className="text-white font-semibold text-sm">{title}</h3>
        {desc && <p className="text-white/35 text-xs mt-0.5">{desc}</p>}
      </div>
      {children}
    </div>
  )
}

function Field({ label, desc, children }) {
  return (
    <div className="grid grid-cols-3 gap-6 mb-4 last:mb-0 items-start">
      <div>
        <div className="text-white/70 text-xs font-medium">{label}</div>
        {desc && <div className="text-white/30 text-[10px] mt-0.5">{desc}</div>}
      </div>
      <div className="col-span-2">{children}</div>
    </div>
  )
}

export default function SettingsPage() {
  const [tab, setTab] = useState('general')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Settings</h1>
          <p className="text-white/35 text-sm">Configure your admin panel</p>
        </div>
        <button onClick={handleSave} className={`admin-btn text-xs transition-all ${saved ? 'admin-btn-primary' : 'admin-btn-primary'}`}>
          <Save className="w-3.5 h-3.5" /> {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="flex gap-1 bg-[#080812] border border-[#1A1A35] rounded-lg p-1 w-fit flex-wrap">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all ${tab === t.id ? 'bg-[#0F0F24] text-white border border-[#1A1A35]' : 'text-white/35 hover:text-white/60'}`}>
            <t.icon className="w-3.5 h-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'general' && (
        <>
          <Section title="Company Information" desc="Basic company details shown across the platform">
            <Field label="Company Name" desc="Your organization name">
              <input className="admin-input text-sm" defaultValue="TekAgility Systems" />
            </Field>
            <Field label="Tagline" desc="Company tagline">
              <input className="admin-input text-sm" defaultValue="Intelligent. Scalable. Secure." />
            </Field>
            <Field label="Website URL" desc="Primary website URL">
              <input className="admin-input text-sm" defaultValue="https://tekagility.com" />
            </Field>
            <Field label="Support Email">
              <input className="admin-input text-sm" defaultValue="info@tekagility.com" />
            </Field>
            <Field label="Phone">
              <input className="admin-input text-sm" defaultValue="+91 99999 99999" />
            </Field>
            <Field label="Address">
              <textarea className="admin-input text-sm resize-none" rows={2} defaultValue="Mumbai, Maharashtra, India" />
            </Field>
          </Section>
          <Section title="Timezone & Regional">
            <Field label="Timezone">
              <select className="admin-input text-sm"><option style={{ background: '#0F0F24' }}>Asia/Kolkata (IST +5:30)</option></select>
            </Field>
            <Field label="Date Format">
              <select className="admin-input text-sm">
                <option style={{ background: '#0F0F24' }}>DD/MM/YYYY</option>
                <option style={{ background: '#0F0F24' }}>MM/DD/YYYY</option>
                <option style={{ background: '#0F0F24' }}>YYYY-MM-DD</option>
              </select>
            </Field>
          </Section>
        </>
      )}

      {tab === 'email' && (
        <Section title="SMTP Configuration" desc="Configure email sending for contact forms, newsletters and notifications">
          <Field label="SMTP Host"><input className="admin-input text-sm" defaultValue="smtp.gmail.com" /></Field>
          <Field label="SMTP Port"><input className="admin-input text-sm" defaultValue="587" /></Field>
          <Field label="SMTP Username"><input className="admin-input text-sm" defaultValue="noreply@tekagility.com" /></Field>
          <Field label="SMTP Password"><input type="password" className="admin-input text-sm" defaultValue="••••••••••••" /></Field>
          <Field label="Encryption">
            <select className="admin-input text-sm"><option style={{ background: '#0F0F24' }}>TLS</option><option style={{ background: '#0F0F24' }}>SSL</option><option style={{ background: '#0F0F24' }}>None</option></select>
          </Field>
          <Field label="From Name"><input className="admin-input text-sm" defaultValue="TekAgility Systems" /></Field>
          <Field label="From Email"><input className="admin-input text-sm" defaultValue="info@tekagility.com" /></Field>
          <div className="mt-4">
            <button className="admin-btn text-white/50 border border-[#1A1A35] text-xs">Send Test Email</button>
          </div>
        </Section>
      )}

      {tab === 'security' && (
        <>
          <Section title="Authentication" desc="Configure login and session security">
            <Field label="Session Timeout" desc="Auto logout after inactivity">
              <select className="admin-input text-sm">
                <option style={{ background: '#0F0F24' }}>30 minutes</option>
                <option style={{ background: '#0F0F24' }}>1 hour</option>
                <option style={{ background: '#0F0F24' }}>4 hours</option>
                <option style={{ background: '#0F0F24' }}>8 hours</option>
              </select>
            </Field>
            <Field label="Two-Factor Auth" desc="Require 2FA for all admins">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative w-10 h-5 bg-[#080812] border border-[#1A1A35] rounded-full">
                  <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-[#00D4FF] transition-all" />
                </div>
                <span className="text-white/50 text-xs">Enabled</span>
              </label>
            </Field>
            <Field label="Max Login Attempts" desc="Before account lock">
              <input type="number" className="admin-input text-sm" defaultValue="5" />
            </Field>
          </Section>
          <Section title="IP Allowlist" desc="Restrict admin access to specific IPs (leave empty for all)">
            <Field label="Allowed IPs" desc="One IP per line">
              <textarea className="admin-input text-sm resize-none font-mono text-xs" rows={4} placeholder="103.21.x.x&#10;45.33.x.x" />
            </Field>
          </Section>
        </>
      )}

      {tab === 'notifications' && (
        <Section title="Notification Preferences" desc="Choose which events trigger admin notifications">
          {[
            { label: 'New Lead Received', desc: 'When a contact form is submitted', enabled: true },
            { label: 'Assessment Completed', desc: 'When a user completes an assessment', enabled: true },
            { label: 'Newsletter Subscription', desc: 'When someone subscribes to newsletter', enabled: false },
            { label: 'New User Login', desc: 'Admin panel login activity', enabled: true },
            { label: 'Failed Login Attempt', desc: 'Security alert for failed logins', enabled: true },
            { label: 'Blog Published', desc: 'When a new post is published', enabled: false },
          ].map(n => (
            <Field key={n.label} label={n.label} desc={n.desc}>
              <label className="flex items-center gap-3 cursor-pointer">
                <div className={`relative w-10 h-5 rounded-full border transition-all ${n.enabled ? 'bg-[#00D4FF]/20 border-[#00D4FF]/40' : 'bg-[#080812] border-[#1A1A35]'}`}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${n.enabled ? 'left-5 bg-[#00D4FF]' : 'left-0.5 bg-white/20'}`} />
                </div>
                <span className="text-white/50 text-xs">{n.enabled ? 'On' : 'Off'}</span>
              </label>
            </Field>
          ))}
        </Section>
      )}

      {tab === 'api' && (
        <Section title="API Keys" desc="Manage API keys for external integrations">
          {[
            { label: 'Google Analytics ID', placeholder: 'G-XXXXXXXXXX', value: 'G-TK123456789' },
            { label: 'Google Tag Manager', placeholder: 'GTM-XXXXXXX', value: '' },
            { label: 'HubSpot API Key', placeholder: 'your-hubspot-key', value: '' },
            { label: 'SendGrid API Key', placeholder: 'SG.xxxxxxxxxx', value: 'SG.demo_key_xxx' },
            { label: 'Cloudinary Cloud Name', placeholder: 'your-cloud-name', value: 'tekagility' },
          ].map(k => (
            <Field key={k.label} label={k.label}>
              <input type={k.value ? 'password' : 'text'} className="admin-input text-sm font-mono" placeholder={k.placeholder} defaultValue={k.value} />
            </Field>
          ))}
        </Section>
      )}
    </div>
  )
}
