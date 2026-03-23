import React, { useState, useEffect } from 'react';
import { getJSON, setJSON, LS_AUTH, LS_PASS, LS_CFG, LS_TEAM, LS_LOGO, LS_GAL, LS_LEAD, defaultCfg, defaultTeam, defaultLogos, defaultGallery, uid } from '../store';
import { X } from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void;
}

export default function AdminModal({ isOpen, onClose, onUpdate }: AdminModalProps) {
  const [isAuthed, setIsAuthed] = useState(false);
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // State for forms
  const [cfg, setCfg] = useState(defaultCfg);
  const [leads, setLeads] = useState<any[]>([]);
  const [logos, setLogos] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [team, setTeam] = useState<any[]>([]);

  // Form inputs
  const [logoText, setLogoText] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [gTitle, setGTitle] = useState('');
  const [gImg, setGImg] = useState('');
  const [gDesc, setGDesc] = useState('');
  
  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('');
  const [tPhoto, setTPhoto] = useState('');
  const [tBio, setTBio] = useState('');
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const authed = localStorage.getItem(LS_AUTH) === '1';
      setIsAuthed(authed);
      if (authed) {
        loadData();
      }
    }
  }, [isOpen]);

  const loadData = () => {
    setCfg(getJSON(LS_CFG, defaultCfg));
    setLeads(getJSON(LS_LEAD, []));
    setLogos(getJSON(LS_LOGO, defaultLogos));
    setGallery(getJSON(LS_GAL, defaultGallery));
    setTeam(getJSON(LS_TEAM, defaultTeam));
  };

  const handleLogin = () => {
    if (login === '1937' && password === '8246') {
      localStorage.setItem(LS_AUTH, '1');
      setIsAuthed(true);
      setLoginError('');
      loadData();
    } else {
      setLoginError('Неверные данные. Ещё раз.');
    }
  };

  const handleLogout = () => {
    localStorage.setItem(LS_AUTH, '0');
    setIsAuthed(false);
    onClose();
  };

  const saveCfg = () => {
    setJSON(LS_CFG, cfg);
    onUpdate();
  };

  const clearLeads = () => {
    setJSON(LS_LEAD, []);
    setLeads([]);
  };

  const deleteLead = (id: string) => {
    const newLeads = leads.filter(l => l.id !== id);
    setJSON(LS_LEAD, newLeads);
    setLeads(newLeads);
  };

  const addLogo = () => {
    if (!logoText && !logoUrl) return;
    const newLogos = [...logos, { id: uid(), text: logoText || 'LOGO', url: logoUrl }];
    setJSON(LS_LOGO, newLogos);
    setLogos(newLogos);
    setLogoText('');
    setLogoUrl('');
    onUpdate();
  };

  const deleteLogo = (id: string) => {
    const newLogos = logos.filter(l => l.id !== id);
    setJSON(LS_LOGO, newLogos);
    setLogos(newLogos);
    onUpdate();
  };

  const addGallery = () => {
    if (!gTitle || !gDesc) return;
    const newGal = [...gallery, { id: uid(), title: gTitle, desc: gDesc, img: gImg }];
    setJSON(LS_GAL, newGal);
    setGallery(newGal);
    setGTitle('');
    setGDesc('');
    setGImg('');
    onUpdate();
  };

  const deleteGallery = (id: string) => {
    const newGal = gallery.filter(g => g.id !== id);
    setJSON(LS_GAL, newGal);
    setGallery(newGal);
    onUpdate();
  };

  const addTeam = () => {
    if (!tName || !tRole || !tBio) return;
    const idx = team.reduce((mx, x) => Math.max(mx, x.idx || 0), 0) + 1;
    const num = String(idx).padStart(2, '0');
    const newTeam = [...team, { id: uid(), idx, num, name: tName, role: tRole, photo: tPhoto, bio: tBio }];
    setJSON(LS_TEAM, newTeam);
    setTeam(newTeam);
    clearTeamForm();
    onUpdate();
  };

  const updateTeam = () => {
    if (!editingTeamId) return;
    const newTeam = team.map(m => m.id === editingTeamId ? { ...m, name: tName, role: tRole, photo: tPhoto, bio: tBio } : m);
    setJSON(LS_TEAM, newTeam);
    setTeam(newTeam);
    clearTeamForm();
    onUpdate();
  };

  const deleteTeam = (id: string) => {
    const newTeam = team.filter(m => m.id !== id);
    setJSON(LS_TEAM, newTeam);
    setTeam(newTeam);
    onUpdate();
  };

  const editTeam = (m: any) => {
    setEditingTeamId(m.id);
    setTName(m.name || '');
    setTRole(m.role || '');
    setTPhoto(m.photo || '');
    setTBio(m.bio || '');
  };

  const clearTeamForm = () => {
    setEditingTeamId(null);
    setTName('');
    setTRole('');
    setTPhoto('');
    setTBio('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 overflow-y-auto">
      <div className="glass-card w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-xl p-6 md:p-10 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>

        {!isAuthed ? (
          <div className="max-w-md mx-auto py-12">
            <h4 className="uppercase tracking-widest mb-6 font-black text-xl">Cabinet Access</h4>
            <div className="flex gap-3 flex-wrap">
              <input 
                type="text" 
                value={login} 
                onChange={e => setLogin(e.target.value)} 
                placeholder="Login" 
                className="glass-input flex-1 px-4 py-3 min-w-[200px]"
              />
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="Password" 
                className="glass-input flex-1 px-4 py-3 min-w-[200px]"
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
              />
              <button onClick={handleLogin} className="glass-btn px-6 py-3 uppercase tracking-widest text-sm font-bold w-full mt-2">Enter</button>
            </div>
            {loginError && <div className="mt-3 text-red-400 text-sm">{loginError}</div>}
          </div>
        ) : (
          <div className="space-y-12">
            <div>
              <h2 className="uppercase tracking-[8px] font-black text-2xl mb-2">Admin Cabinet</h2>
              <p className="opacity-70 text-sm max-w-2xl">Управление контентом, заявками и настройками.</p>
            </div>

            {/* Site Content */}
            <div className="border border-white/10 bg-white/5 p-6 rounded-lg">
              <h3 className="uppercase tracking-widest font-black text-lg mb-2">Site Content</h3>
              <p className="opacity-70 text-sm mb-6">Меняй ключевые тексты и контакты.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Hero Title (HTML ok)</label>
                  <input value={cfg.heroTitle} onChange={e => setCfg({...cfg, heroTitle: e.target.value})} className="glass-input w-full p-3" />
                </div>
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Hero Subtitle</label>
                  <input value={cfg.heroSub} onChange={e => setCfg({...cfg, heroSub: e.target.value})} className="glass-input w-full p-3" />
                </div>
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Contact Phone</label>
                  <input value={cfg.phone} onChange={e => setCfg({...cfg, phone: e.target.value})} className="glass-input w-full p-3" />
                </div>
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">About Intro</label>
                  <textarea value={cfg.aboutIntro} onChange={e => setCfg({...cfg, aboutIntro: e.target.value})} className="glass-input w-full p-3 min-h-[100px]" />
                </div>
              </div>
              <button onClick={saveCfg} className="glass-btn mt-6 px-6 py-3 uppercase tracking-widest text-sm font-bold">Save Content</button>
            </div>

            {/* Leads */}
            <div className="border border-white/10 bg-white/5 p-6 rounded-lg">
              <h3 className="uppercase tracking-widest font-black text-lg mb-2">Leads</h3>
              <p className="opacity-70 text-sm mb-6">Заявки с формы.</p>
              <div className="flex gap-3 mb-6">
                <button onClick={() => navigator.clipboard.writeText(JSON.stringify(leads, null, 2))} className="glass-btn px-4 py-2 uppercase tracking-widest text-xs">Export JSON</button>
                <button onClick={clearLeads} className="glass-btn glass-btn-danger px-4 py-2 uppercase tracking-widest text-xs">Clear All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase tracking-widest opacity-80 border-b border-white/10">
                    <tr>
                      <th className="pb-3 pr-4">Date</th>
                      <th className="pb-3 pr-4">Name</th>
                      <th className="pb-3 pr-4">Email</th>
                      <th className="pb-3 pr-4">Budget</th>
                      <th className="pb-3 pr-4">Message</th>
                      <th className="pb-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {leads.length === 0 ? (
                      <tr><td colSpan={6} className="py-4 opacity-60 text-center">Нет заявок</td></tr>
                    ) : leads.map(l => (
                      <tr key={l.id}>
                        <td className="py-3 pr-4"><span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs whitespace-nowrap">{new Date(l.createdAt).toLocaleDateString()}</span></td>
                        <td className="py-3 pr-4">{l.name}</td>
                        <td className="py-3 pr-4">{l.email}</td>
                        <td className="py-3 pr-4"><span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs whitespace-nowrap">{l.budget}</span></td>
                        <td className="py-3 pr-4 max-w-[200px] truncate opacity-80">{l.message}</td>
                        <td className="py-3"><button onClick={() => deleteLead(l.id)} className="glass-btn glass-btn-danger px-3 py-1 text-xs uppercase">Del</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Logos */}
            <div className="border border-white/10 bg-white/5 p-6 rounded-lg">
              <h3 className="uppercase tracking-widest font-black text-lg mb-2">Partners Logos</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Logo Text</label>
                  <input value={logoText} onChange={e => setLogoText(e.target.value)} className="glass-input w-full p-3" placeholder="SAMSUNG" />
                </div>
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Logo Image URL (optional)</label>
                  <input value={logoUrl} onChange={e => setLogoUrl(e.target.value)} className="glass-input w-full p-3" placeholder="https://..." />
                </div>
              </div>
              <button onClick={addLogo} className="glass-btn px-6 py-3 uppercase tracking-widest text-sm font-bold mb-6">Add Logo</button>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase tracking-widest opacity-80 border-b border-white/10">
                    <tr><th className="pb-3 pr-4">Text</th><th className="pb-3 pr-4">URL</th><th className="pb-3">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {logos.map(l => (
                      <tr key={l.id}>
                        <td className="py-3 pr-4">{l.text}</td>
                        <td className="py-3 pr-4 max-w-[200px] truncate opacity-80">{l.url}</td>
                        <td className="py-3"><button onClick={() => deleteLogo(l.id)} className="glass-btn glass-btn-danger px-3 py-1 text-xs uppercase">Del</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Gallery */}
            <div className="border border-white/10 bg-white/5 p-6 rounded-lg">
              <h3 className="uppercase tracking-widest font-black text-lg mb-2">Gallery</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Title</label>
                  <input value={gTitle} onChange={e => setGTitle(e.target.value)} className="glass-input w-full p-3" />
                </div>
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Image URL</label>
                  <input value={gImg} onChange={e => setGImg(e.target.value)} className="glass-input w-full p-3" />
                </div>
                <div className="md:col-span-2">
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Description</label>
                  <textarea value={gDesc} onChange={e => setGDesc(e.target.value)} className="glass-input w-full p-3 min-h-[80px]" />
                </div>
              </div>
              <button onClick={addGallery} className="glass-btn px-6 py-3 uppercase tracking-widest text-sm font-bold mb-6">Add Item</button>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase tracking-widest opacity-80 border-b border-white/10">
                    <tr><th className="pb-3 pr-4">Title</th><th className="pb-3 pr-4">Desc</th><th className="pb-3">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {gallery.map(g => (
                      <tr key={g.id}>
                        <td className="py-3 pr-4">{g.title}</td>
                        <td className="py-3 pr-4 max-w-[300px] truncate opacity-80">{g.desc}</td>
                        <td className="py-3"><button onClick={() => deleteGallery(g.id)} className="glass-btn glass-btn-danger px-3 py-1 text-xs uppercase">Del</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Team */}
            <div className="border border-white/10 bg-white/5 p-6 rounded-lg">
              <h3 className="uppercase tracking-widest font-black text-lg mb-2">Team</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Name</label>
                  <input value={tName} onChange={e => setTName(e.target.value)} className="glass-input w-full p-3" />
                </div>
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Role</label>
                  <input value={tRole} onChange={e => setTRole(e.target.value)} className="glass-input w-full p-3" />
                </div>
                <div>
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Photo URL</label>
                  <input value={tPhoto} onChange={e => setTPhoto(e.target.value)} className="glass-input w-full p-3" />
                </div>
                <div className="md:col-span-2">
                  <label className="block uppercase tracking-widest text-xs opacity-80 mb-2">Bio</label>
                  <textarea value={tBio} onChange={e => setTBio(e.target.value)} className="glass-input w-full p-3 min-h-[80px]" />
                </div>
              </div>
              <div className="flex gap-3 mb-6">
                {!editingTeamId ? (
                  <button onClick={addTeam} className="glass-btn px-6 py-3 uppercase tracking-widest text-sm font-bold">Add Member</button>
                ) : (
                  <>
                    <button onClick={updateTeam} className="glass-btn px-6 py-3 uppercase tracking-widest text-sm font-bold">Update</button>
                    <button onClick={clearTeamForm} className="glass-btn glass-btn-danger px-6 py-3 uppercase tracking-widest text-sm font-bold">Cancel</button>
                  </>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase tracking-widest opacity-80 border-b border-white/10">
                    <tr><th className="pb-3 pr-4">#</th><th className="pb-3 pr-4">Name</th><th className="pb-3 pr-4">Role</th><th className="pb-3">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {team.map(m => (
                      <tr key={m.id}>
                        <td className="py-3 pr-4">{m.num}</td>
                        <td className="py-3 pr-4">{m.name}</td>
                        <td className="py-3 pr-4">{m.role}</td>
                        <td className="py-3 flex gap-2">
                          <button onClick={() => editTeam(m)} className="glass-btn px-3 py-1 text-xs uppercase">Edit</button>
                          <button onClick={() => deleteTeam(m.id)} className="glass-btn glass-btn-danger px-3 py-1 text-xs uppercase">Del</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-white/10">
              <button onClick={handleLogout} className="glass-btn px-6 py-3 uppercase tracking-widest text-sm font-bold">Logout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
