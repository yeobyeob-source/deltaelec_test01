import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Settings, 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  Menu, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  ChevronDown,
  LayoutDashboard,
  FileText,
  Palette,
  Globe,
  LogOut,
  ExternalLink,
  List,
  Link as LinkIcon,
  Info,
  Briefcase,
  BarChart3,
  Image as ImageIcon,
  TrendingDown,
  Sun
} from 'lucide-react';
import { Post, SiteSettings, MenuItem } from './types';

const ICON_MAP: Record<string, any> = {
  Zap,
  Globe,
  Palette,
  Briefcase,
  BarChart3,
  Info,
  Phone,
  Mail,
  MapPin,
  TrendingDown,
  Sun
};

function DynamicSection({ menu, posts, settings, primaryColor, index }: any) {
  const content = menu.content ? JSON.parse(menu.content) : null;
  const sectionId = menu.link.startsWith('#') ? menu.link.substring(1) : undefined;
  const bgColor = content?.bgColor || (menu.type === 'services' || menu.type === 'posts' ? '#f8fafc' : '#ffffff');

  switch (menu.type) {
    case 'about':
      return (
        <section id={sectionId} className="py-24 overflow-hidden" style={{ backgroundColor: bgColor }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block px-4 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest mb-6">
                  About Us
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                  {(() => {
                    const title = content?.title || menu.label;
                    if (title.includes('DELTA ELECTRIC')) {
                      const parts = title.split('DELTA ELECTRIC');
                      return (
                        <div className="flex flex-col gap-4">
                          <span>{parts[0]}</span>
                          {settings.logo_url ? (
                            <img 
                              src={settings.logo_url} 
                              className="h-12 md:h-20 w-auto object-contain object-left" 
                              alt="DELTA ELECTRIC" 
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <span className="font-display tracking-wider">DELTA ELECTRIC</span>
                          )}
                          {parts[1] && <span>{parts[1]}</span>}
                        </div>
                      );
                    }
                    return title;
                  })()}
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-10 whitespace-pre-wrap">
                  {content?.text || '회사 소개 내용을 입력해주세요.'}
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                  <img 
                    src={content?.image || "https://picsum.photos/seed/about/800/800"} 
                    className="w-full h-full object-cover"
                    alt="About"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white rounded-3xl p-8 shadow-xl hidden md:block">
                  <div className="w-full h-full rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${primaryColor}10` }}>
                    <Zap className="w-10 h-10" style={{ color: primaryColor }} />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      );

    case 'services':
      const serviceItems = content?.items || (Array.isArray(content) ? content : []);
      return (
        <section id={sectionId} className="py-24" style={{ backgroundColor: bgColor }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{menu.label}</h2>
              <div className="w-16 h-1 mx-auto rounded-full" style={{ backgroundColor: primaryColor }}></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {serviceItems.map((service: any, i: number) => {
                const Icon = ICON_MAP[service.icon] || Zap;
                return (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -10 }}
                    className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all"
                  >
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ backgroundColor: `${primaryColor}10` }}>
                      <Icon className="w-7 h-7" style={{ color: primaryColor }} />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed mb-6">{service.desc}</p>
                    <button className="text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all" style={{ color: primaryColor }}>
                      자세히 보기 <ChevronRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      );

    case 'stats':
      const statItems = content?.items || (Array.isArray(content) ? content : []);
      return (
        <section id={sectionId} className="py-20" style={{ backgroundColor: bgColor }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {statItems.map((stat: any, i: number) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: primaryColor }}>{stat.value}</div>
                  <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'posts':
      const filteredPosts = content?.category 
        ? posts.filter((p: any) => p.category === content.category)
        : posts;
      const displayLimit = content?.limit || 3;
      
      return (
        <section id={sectionId} className="py-24" style={{ backgroundColor: bgColor }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{menu.label}</h2>
                <p className="text-slate-600">델타전력의 혁신적인 행보를 확인하세요.</p>
              </div>
              <button className="hidden md:block text-sm font-bold px-6 py-3 rounded-full border border-slate-200 hover:bg-white transition-colors">
                전체 보기
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {filteredPosts.slice(0, displayLimit).map((post: any, i: number) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={post.image_url} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      alt={post.title}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-bold uppercase tracking-wider">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="text-xs text-slate-400 mb-3">
                      {new Date(post.created_at).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long' })}
                    </div>
                    <h3 className="text-xl font-bold mb-4 group-hover:text-red-600 transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6">{post.content}</p>
                    <button className="text-sm font-bold flex items-center gap-1" style={{ color: primaryColor }}>
                      더 읽어보기 <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      );

    case 'contact':
      return (
        <section id={sectionId} className="py-24" style={{ backgroundColor: bgColor }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 blur-[100px] rounded-full -mr-48 -mt-48"></div>
              <div className="relative z-10 grid md:grid-cols-2 gap-16">
                <div>
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 whitespace-pre-wrap">
                    {content?.title || '함께 미래를\n설계해 볼까요?'}
                  </h2>
                  <p className="text-slate-400 text-lg mb-12 whitespace-pre-wrap">
                    {content?.text || '델타전력은 고객의 니즈에 최적화된 최상의 전력 솔루션을 제공합니다. 지금 바로 전문가와 상담하세요.'}
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 text-white">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">이메일</div>
                        <div className="text-lg font-medium">{settings.contact_email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-white">
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">본사 위치</div>
                        <div className="text-lg font-medium">{settings.address}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-2xl">
                  <form 
                    action="https://formspree.io/f/xjgapbkq"
                    method="POST"
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">성함</label>
                        <input 
                          name="name"
                          type="text" 
                          required
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all" 
                          placeholder="홍길동" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-500">연락처</label>
                        <input 
                          name="phone"
                          type="text" 
                          required
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all" 
                          placeholder="010-0000-0000" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500">문의 유형</label>
                      <select 
                        name="type"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      >
                        <option>전기공사 견적 문의</option>
                        <option>신재생 에너지 상담</option>
                        <option>채용 문의</option>
                        <option>기타</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500">문의 내용</label>
                      <textarea 
                        name="message"
                        rows={4} 
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all" 
                        placeholder="상세한 문의 내용을 입력해주세요."
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="w-full py-4 rounded-xl font-bold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
                      style={{ backgroundColor: primaryColor }}
                    >
                      문의 보내기
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      );

    default:
      return null;
  }
}

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'posts' | 'settings' | 'menus' | 'media'>('posts');
  const [currentSection, setCurrentSection] = useState<string | number>('home');
  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [editingMenu, setEditingMenu] = useState<Partial<MenuItem> | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [postsRes, settingsRes, menusRes] = await Promise.all([
        fetch('/api/posts'),
        fetch('/api/settings'),
        fetch('/api/menus')
      ]);
      const postsData = await postsRes.json();
      const settingsData = await settingsRes.json();
      const menusData = await menusRes.json();
      setPosts(postsData);
      setSettings(settingsData);
      setMenus(menusData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (newSettings: Partial<SiteSettings>) => {
    try {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      });
      fetchData();
    } catch (error) {
      console.error('설정 저장 실패', error);
    }
  };

  const handleSavePost = async (post: Partial<Post>) => {
    try {
      const method = post.id ? 'PUT' : 'POST';
      const url = post.id ? `/api/posts/${post.id}` : '/api/posts';
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      setEditingPost(null);
      fetchData();
    } catch (error) {
      console.error('게시글 저장 실패', error);
    }
  };

  const handleDeletePost = async (id: number) => {
    try {
      await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (error) {
      console.error('게시글 삭제 실패', error);
    }
  };

  const handleSaveMenu = async (menu: Partial<MenuItem>) => {
    try {
      const method = menu.id ? 'PUT' : 'POST';
      const url = menu.id ? `/api/menus/${menu.id}` : '/api/menus';
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(menu),
      });
      setEditingMenu(null);
      fetchData();
    } catch (error) {
      console.error('메뉴 저장 실패', error);
    }
  };

  const handleDeleteMenu = async (id: number) => {
    try {
      await fetch(`/api/menus/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (error) {
      console.error('메뉴 삭제 실패', error);
    }
  };

  if (loading || !settings) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Zap className="w-12 h-12 text-red-600" />
        </motion.div>
      </div>
    );
  }

  const primaryColor = settings.primary_color || '#E11D48';

  const renderStyledText = (text: string) => {
    if (text.includes('DELTA ELECTRIC')) {
      const parts = text.split('DELTA ELECTRIC');
      return (
        <>
          {parts[0]}
          <span className="font-display tracking-wider">DELTA ELECTRIC</span>
          {parts[1]}
        </>
      );
    }
    return text;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-red-100 selection:text-red-900" style={{ fontFamily: settings.font_family }}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <button 
              onClick={() => setCurrentSection('home')}
              className="flex items-center gap-4 hover:opacity-80 transition-opacity"
            >
              <img src={settings.logo_url} className="h-16 w-auto object-contain" alt={settings.site_name} referrerPolicy="no-referrer" />
              <span className="text-3xl font-bold tracking-tight">{renderStyledText(settings.site_name)}</span>
            </button>
            
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => setCurrentSection('home')}
                className={`text-lg font-bold transition-colors ${currentSection === 'home' ? 'text-red-600' : 'hover:text-red-600'}`}
              >
                홈
              </button>
              {menus.filter(m => !m.parent_id).map(menu => {
                const subItems = menus.filter(m => m.parent_id === menu.id);
                if (subItems.length > 0) {
                  return (
                    <div key={menu.id} className="relative group">
                      <button className={`text-lg font-bold transition-colors flex items-center gap-1 py-4 ${currentSection === menu.id || subItems.some(s => s.id === currentSection) ? 'text-red-600' : 'hover:text-red-600'}`}>
                        {menu.label}
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      <div className="absolute top-full left-0 pt-0 hidden group-hover:block min-w-[200px]">
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden mt-2">
                          {subItems.map(sub => (
                            <button 
                              key={sub.id} 
                              onClick={() => setCurrentSection(sub.id)}
                              className={`w-full text-left block px-6 py-4 text-base font-medium transition-colors border-b border-slate-50 last:border-0 ${currentSection === sub.id ? 'bg-red-50 text-red-600' : 'text-slate-600 hover:bg-slate-50 hover:text-red-600'}`}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <button 
                    key={menu.id} 
                    onClick={() => setCurrentSection(menu.id)}
                    className={`text-lg font-bold transition-colors ${currentSection === menu.id ? 'text-red-600' : 'hover:text-red-600'}`}
                  >
                    {menu.label}
                  </button>
                );
              })}
              <button 
                onClick={() => setIsAdmin(!isAdmin)}
                className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                title="관리자 모드"
              >
                {isAdmin ? <LogOut className="w-5 h-5 text-slate-600" /> : <Settings className="w-5 h-5 text-slate-600" />}
              </button>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <button onClick={() => setIsAdmin(!isAdmin)} className="p-2">
                <Settings className="w-5 h-5" />
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && !isAdmin && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[40] bg-slate-900/20 backdrop-blur-sm md:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-64 z-[45] bg-white shadow-2xl p-8 md:hidden"
            >
              <div className="flex flex-col gap-6 mt-12">
                <button 
                  onClick={() => { setCurrentSection('home'); setIsMenuOpen(false); }}
                  className={`text-left text-lg font-bold transition-colors ${currentSection === 'home' ? 'text-red-600' : 'hover:text-red-600'}`}
                >
                  홈
                </button>
                {menus.filter(m => !m.parent_id).map(menu => {
                  const subItems = menus.filter(m => m.parent_id === menu.id);
                  return (
                    <div key={menu.id} className="flex flex-col gap-4">
                      <button 
                        onClick={() => { setCurrentSection(menu.id); setIsMenuOpen(false); }}
                        className={`text-left text-lg font-bold transition-colors ${currentSection === menu.id ? 'text-red-600' : 'hover:text-red-600'}`}
                      >
                        {menu.label}
                      </button>
                      {subItems.length > 0 && (
                        <div className="flex flex-col gap-3 pl-4 border-l-2 border-slate-100">
                          {subItems.map(sub => (
                            <button 
                              key={sub.id} 
                              onClick={() => { setCurrentSection(sub.id); setIsMenuOpen(false); }}
                              className={`text-left text-base font-medium transition-colors ${currentSection === sub.id ? 'text-red-600' : 'text-slate-500 hover:text-red-600'}`}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAdmin ? (
          <AdminDashboard 
            settings={settings}
            posts={posts}
            menus={menus}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onSaveSettings={handleSaveSettings}
            onSavePost={handleSavePost}
            onDeletePost={handleDeletePost}
            onSaveMenu={handleSaveMenu}
            onDeleteMenu={handleDeleteMenu}
            editingPost={editingPost}
            setEditingPost={setEditingPost}
            editingMenu={editingMenu}
            setEditingMenu={setEditingMenu}
            onClose={() => setIsAdmin(false)}
          />
        ) : (
          <main className="pt-24 min-h-[calc(100vh-300px)]">
            <AnimatePresence mode="wait">
              {currentSection === 'home' ? (
                <motion.section 
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative h-[80vh] flex items-center overflow-hidden"
                >
                  <div className="absolute inset-0 z-0">
                    <img 
                      src={settings.hero_image_url} 
                      className="w-full h-full object-cover brightness-[0.4]"
                      alt="Hero Background"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                      className="max-w-3xl"
                    >
                      <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        {(() => {
                          const title = settings.hero_title;
                          if (title.includes('DELTA ELECTRIC')) {
                            const parts = title.split('DELTA ELECTRIC');
                            return (
                              <div className="flex flex-col gap-4">
                                <span>{parts[0]}</span>
                                {settings.logo_url ? (
                                  <img 
                                    src={settings.logo_url} 
                                    className="h-16 md:h-24 w-auto object-contain object-left brightness-0 invert" 
                                    alt="DELTA ELECTRIC" 
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <span className="font-display tracking-wider">DELTA ELECTRIC</span>
                                )}
                                {parts[1] && <span>{parts[1]}</span>}
                              </div>
                            );
                          }
                          return renderStyledText(title);
                        })()}
                      </h1>
                      <p className="text-xl text-slate-200 mb-10 leading-relaxed">
                        {settings.hero_subtitle}
                      </p>
                      <div className="flex flex-wrap gap-4">
                        <button 
                          className="px-8 py-4 rounded-full font-semibold text-white transition-all hover:scale-105 active:scale-95"
                          style={{ backgroundColor: primaryColor }}
                          onClick={() => {
                            const contactMenu = menus.find(m => m.type === 'contact');
                            if (contactMenu) setCurrentSection(contactMenu.id);
                          }}
                        >
                          사업 문의하기
                        </button>
                        <button className="px-8 py-4 rounded-full font-semibold bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all">
                          회사소개서 다운로드
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </motion.section>
              ) : (
                menus.map((menu, index) => (
                  currentSection === menu.id && (
                    <motion.div
                      key={menu.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                    >
                      <DynamicSection 
                        menu={menu} 
                        posts={posts} 
                        settings={settings} 
                        primaryColor={primaryColor}
                        index={index}
                      />
                    </motion.div>
                  )
                ))
              )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-100 py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                  <button 
                    onClick={() => setCurrentSection('home')}
                    className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                  >
                    <img src={settings.logo_url} className="h-12 w-auto object-contain" alt={settings.site_name} referrerPolicy="no-referrer" />
                    <span className="text-2xl font-bold tracking-tight">{renderStyledText(settings.site_name)}</span>
                  </button>
                  <div className="text-sm text-slate-500">
                    {settings.footer_copyright || `© 2024 ${settings.site_name}. All rights reserved.`}
                  </div>
                  <div className="flex gap-6">
                    {settings.footer_blog_url && <a href={settings.footer_blog_url} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-red-600 transition-colors">블로그</a>}
                    {settings.footer_insta_url && <a href={settings.footer_insta_url} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-red-600 transition-colors">인스타그램</a>}
                    {settings.footer_youtube_url && <a href={settings.footer_youtube_url} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-red-600 transition-colors">유튜브</a>}
                  </div>
                </div>
              </div>
            </footer>
          </main>
        )}
      </AnimatePresence>
    </div>
  );
}

function AdminDashboard({ 
  settings, 
  posts, 
  menus,
  activeTab, 
  setActiveTab, 
  onSaveSettings, 
  onSavePost, 
  onDeletePost,
  onSaveMenu,
  onDeleteMenu,
  editingPost,
  setEditingPost,
  editingMenu,
  setEditingMenu,
  onClose
}: {
  settings: SiteSettings;
  posts: Post[];
  menus: MenuItem[];
  activeTab: 'posts' | 'settings' | 'menus' | 'media';
  setActiveTab: (tab: 'posts' | 'settings' | 'menus' | 'media') => void;
  onSaveSettings: (s: Partial<SiteSettings>) => void;
  onSavePost: (p: Partial<Post>) => void;
  onDeletePost: (id: number) => void;
  onSaveMenu: (m: Partial<MenuItem>) => void;
  onDeleteMenu: (id: number) => void;
  editingPost: Partial<Post> | null;
  setEditingPost: (p: Partial<Post> | null) => void;
  editingMenu: Partial<MenuItem> | null;
  setEditingMenu: (m: Partial<MenuItem> | null) => void;
  onClose: () => void;
}) {
  const [localSettings, setLocalSettings] = useState(settings);
  const [postCategoryFilter, setPostCategoryFilter] = useState('프로젝트');
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: 'post' | 'menu', id: number } | null>(null);

  const categories = ['프로젝트'];
  const filteredPosts = postCategoryFilter === '전체' 
    ? posts 
    : posts.filter(p => p.category === postCategoryFilter);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="fixed inset-0 z-[100] bg-slate-50 flex"
    >
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-red-600">
            <LayoutDashboard className="w-5 h-5" />
            <span>관리자 패널</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('posts')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'posts' ? 'bg-red-50 text-red-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <FileText className="w-4 h-4" />
            콘텐츠 관리
          </button>
          <button 
            onClick={() => setActiveTab('menus')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'menus' ? 'bg-red-50 text-red-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <List className="w-4 h-4" />
            메뉴 관리
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'settings' ? 'bg-red-50 text-red-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Palette className="w-4 h-4" />
            사이트 설정
          </button>
          <button 
            onClick={() => setActiveTab('media')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'media' ? 'bg-red-50 text-red-600' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <ImageIcon className="w-4 h-4" />
            미디어 관리
          </button>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={onClose}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            사이트로 돌아가기
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-8 md:p-12">
        <div className="max-w-5xl mx-auto">
          {activeTab === 'posts' ? (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold mb-1">콘텐츠 관리</h2>
                  <p className="text-sm text-slate-500">뉴스, 사업분야, 프로젝트 게시글을 작성하고 관리합니다.</p>
                </div>
                <button 
                  onClick={() => setEditingPost({ 
                    title: '', 
                    content: '', 
                    category: '프로젝트', 
                    image_url: 'https://picsum.photos/800/600',
                    created_at: new Date().toISOString()
                  })}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  새 게시글 작성
                </button>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setPostCategoryFilter(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${postCategoryFilter === cat ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid gap-4">
                {filteredPosts.length === 0 ? (
                  <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 text-center">
                    <FileText className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                    <p className="text-slate-400 font-medium">등록된 게시글이 없습니다.</p>
                  </div>
                ) : (
                  filteredPosts.map(post => (
                    <div key={post.id} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between group hover:border-red-200 transition-all">
                      <div className="flex items-center gap-6">
                        <img src={post.image_url} className="w-16 h-16 rounded-xl object-cover" alt="" referrerPolicy="no-referrer" />
                        <div>
                          <div className="text-xs font-bold text-red-600 mb-1 uppercase tracking-wider">{post.category}</div>
                          <h3 className="font-bold text-slate-900">{post.title}</h3>
                          <div className="text-xs text-slate-400 mt-1">{new Date(post.created_at).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 transition-all">
                        <button 
                          onClick={() => setEditingPost(post)}
                          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeleteConfirm({ type: 'post', id: post.id })}
                          className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : activeTab === 'menus' ? (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold mb-1">메뉴 관리</h2>
                  <p className="text-sm text-slate-500">홈페이지 상단 네비게이션 메뉴를 관리합니다.</p>
                </div>
                <button 
                  onClick={() => setEditingMenu({ label: '', link: '', order_index: menus.length })}
                  className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  새 메뉴 추가
                </button>
              </div>

              <div className="grid gap-4">
                {menus.filter(m => !m.parent_id).sort((a, b) => a.order_index - b.order_index).map(menu => (
                  <React.Fragment key={menu.id}>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 flex items-center justify-between group hover:border-red-200 transition-all">
                      <div className="flex items-center gap-6">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 font-bold">
                          {menu.order_index}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">{menu.label}</h3>
                          <div className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <LinkIcon className="w-3 h-3" />
                              {menu.link}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              {menu.type}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 transition-all">
                        <button 
                          onClick={() => setEditingMenu(menu)}
                          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setDeleteConfirm({ type: 'menu', id: menu.id })}
                          className="p-2 rounded-lg hover:bg-red-50 text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {menus.filter(m => m.parent_id === menu.id).sort((a, b) => a.order_index - b.order_index).map(sub => (
                      <div key={sub.id} className="ml-12 bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between group hover:border-red-200 transition-all">
                        <div className="flex items-center gap-4">
                          <ChevronRight className="w-4 h-4 text-slate-300" />
                          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-400 text-xs font-bold">
                            {sub.order_index}
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-900 text-sm">{sub.label}</h3>
                            <div className="text-[10px] text-slate-400 flex items-center gap-2">
                              <span className="flex items-center gap-1">
                                <LinkIcon className="w-2 h-2" />
                                {sub.link}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 transition-all">
                          <button 
                            onClick={() => setEditingMenu(sub)}
                            className="p-1.5 rounded-lg hover:bg-white text-slate-600"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          <button 
                            onClick={() => onDeleteMenu(sub.id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ) : activeTab === 'settings' ? (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-1">사이트 설정</h2>
                <p className="text-sm text-slate-500">브랜드 아이덴티티와 연락처 정보를 커스터마이징합니다.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6 bg-white p-8 rounded-3xl border border-slate-200">
                  <h3 className="font-bold flex items-center gap-2 mb-4">
                    <Globe className="w-4 h-4 text-red-600" />
                    기본 정보
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">사이트 이름</label>
                      <input 
                        type="text" 
                        value={localSettings.site_name}
                        onChange={e => setLocalSettings({ ...localSettings, site_name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">포인트 컬러</label>
                      <div className="flex gap-4">
                        <input 
                          type="color" 
                          value={localSettings.primary_color}
                          onChange={e => setLocalSettings({ ...localSettings, primary_color: e.target.value })}
                          className="h-12 w-20 rounded-lg cursor-pointer"
                        />
                        <input 
                          type="text" 
                          value={localSettings.primary_color}
                          onChange={e => setLocalSettings({ ...localSettings, primary_color: e.target.value })}
                          className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">폰트 패밀리</label>
                      <select 
                        value={localSettings.font_family}
                        onChange={e => setLocalSettings({ ...localSettings, font_family: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      >
                        <option value="'ONE-Mobile-Gothic', sans-serif">ONE 모바일 고딕</option>
                        <option value="Inter">Inter (Sans-serif)</option>
                        <option value="'Noto Sans KR'">Noto Sans KR</option>
                        <option value="Georgia">Georgia (Serif)</option>
                        <option value="monospace">Monospace</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 bg-white p-8 rounded-3xl border border-slate-200">
                  <h3 className="font-bold flex items-center gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-red-600" />
                    연락처 및 주소
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">이메일</label>
                      <input 
                        type="email" 
                        value={localSettings.contact_email}
                        onChange={e => setLocalSettings({ ...localSettings, contact_email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">주소</label>
                      <textarea 
                        value={localSettings.address}
                        onChange={e => setLocalSettings({ ...localSettings, address: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-6 bg-white p-8 rounded-3xl border border-slate-200">
                  <h3 className="font-bold flex items-center gap-2 mb-4">
                    <Zap className="w-4 h-4 text-red-600" />
                    히어로 섹션 (메인 화면)
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">메인 타이틀</label>
                      <input 
                        type="text" 
                        value={localSettings.hero_title}
                        onChange={e => setLocalSettings({ ...localSettings, hero_title: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">서브 타이틀</label>
                      <textarea 
                        value={localSettings.hero_subtitle}
                        onChange={e => setLocalSettings({ ...localSettings, hero_subtitle: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-6 bg-white p-8 rounded-3xl border border-slate-200">
                  <h3 className="font-bold flex items-center gap-2 mb-4">
                    <LayoutDashboard className="w-4 h-4 text-red-600" />
                    하단바 (푸터) 설정
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">카피라이트 문구</label>
                      <input 
                        type="text" 
                        value={localSettings.footer_copyright || ''}
                        onChange={e => setLocalSettings({ ...localSettings, footer_copyright: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                        placeholder="© 2024 주식회사 델타전력. All rights reserved."
                      />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">블로그 URL</label>
                        <input 
                          type="text" 
                          value={localSettings.footer_blog_url || ''}
                          onChange={e => setLocalSettings({ ...localSettings, footer_blog_url: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                          placeholder="https://blog.naver.com/..."
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">인스타그램 URL</label>
                        <input 
                          type="text" 
                          value={localSettings.footer_insta_url || ''}
                          onChange={e => setLocalSettings({ ...localSettings, footer_insta_url: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                          placeholder="https://instagram.com/..."
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase">유튜브 URL</label>
                        <input 
                          type="text" 
                          value={localSettings.footer_youtube_url || ''}
                          onChange={e => setLocalSettings({ ...localSettings, footer_youtube_url: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                          placeholder="https://youtube.com/..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  onClick={() => onSaveSettings(localSettings)}
                  className="flex items-center gap-2 px-8 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                >
                  <Save className="w-5 h-5" />
                  설정 저장하기
                </button>
              </div>
            </div>
          ) : activeTab === 'media' ? (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-1">이미지 및 아이콘 관리</h2>
                <p className="text-sm text-slate-500">홈페이지의 주요 시각 요소를 한곳에서 관리합니다.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6 bg-white p-8 rounded-3xl border border-slate-200">
                  <h3 className="font-bold flex items-center gap-2 mb-4 text-red-600">
                    <ImageIcon className="w-4 h-4" />
                    브랜드 이미지
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">공식 로고 URL</label>
                      <div className="flex gap-4 items-center">
                        <img src={localSettings.logo_url} className="h-12 w-12 object-contain bg-slate-50 rounded-lg p-2" alt="Logo Preview" />
                        <input 
                          type="text" 
                          value={localSettings.logo_url}
                          onChange={e => setLocalSettings({ ...localSettings, logo_url: e.target.value })}
                          className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase">메인 히어로 배경</label>
                      <div className="space-y-3">
                        <img src={localSettings.hero_image_url} className="w-full h-32 object-cover rounded-xl" alt="Hero Preview" />
                        <input 
                          type="text" 
                          value={localSettings.hero_image_url}
                          onChange={e => setLocalSettings({ ...localSettings, hero_image_url: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 bg-white p-8 rounded-3xl border border-slate-200">
                  <h3 className="font-bold flex items-center gap-2 mb-4 text-red-600">
                    <Zap className="w-4 h-4" />
                    섹션별 아이콘 및 이미지
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    각 섹션의 아이콘과 이미지는 <span className="font-bold text-red-600">'메뉴 관리'</span> 탭에서 해당 메뉴를 수정하여 직접 변경할 수 있습니다.
                  </p>
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                          <Info className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                          <div className="text-sm font-bold">회사소개 이미지</div>
                          <div className="text-[10px] text-slate-400">About Section Image</div>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const aboutMenu = menus.find(m => m.type === 'about');
                          if (aboutMenu) {
                            setActiveTab('menus');
                            setEditingMenu(aboutMenu);
                          }
                        }}
                        className="text-xs font-bold text-red-600 hover:underline"
                      >
                        수정하러 가기
                      </button>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                          <Briefcase className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                          <div className="text-sm font-bold">사업영역 아이콘</div>
                          <div className="text-[10px] text-slate-400">Services Icons</div>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          const servicesMenu = menus.find(m => m.type === 'services');
                          if (servicesMenu) {
                            setActiveTab('menus');
                            setEditingMenu(servicesMenu);
                          }
                        }}
                        className="text-xs font-bold text-red-600 hover:underline"
                      >
                        수정하러 가기
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  onClick={() => onSaveSettings(localSettings)}
                  className="flex items-center gap-2 px-8 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                >
                  <Save className="w-5 h-5" />
                  이미지 설정 저장하기
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center"
          >
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trash2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">정말 삭제하시겠습니까?</h3>
            <p className="text-slate-500 mb-8">삭제된 데이터는 복구할 수 없습니다.</p>
            <div className="flex gap-3">
              <button 
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-6 py-3 rounded-xl font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
              >
                취소
              </button>
              <button 
                onClick={() => {
                  if (deleteConfirm.type === 'post') onDeletePost(deleteConfirm.id);
                  else onDeleteMenu(deleteConfirm.id);
                  setDeleteConfirm(null);
                }}
                className="flex-1 px-6 py-3 rounded-xl font-bold bg-red-600 text-white hover:bg-red-700 transition-all shadow-lg shadow-red-200"
              >
                삭제하기
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Post Editor Modal */}
      <AnimatePresence>
        {editingPost && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingPost(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-8 md:p-12 overflow-y-auto">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold">{editingPost.id ? '게시글 수정' : '새 게시글 작성'}</h3>
                  <button onClick={() => setEditingPost(null)} className="p-2 hover:bg-slate-100 rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">제목</label>
                    <input 
                      type="text" 
                      value={editingPost.title || ''}
                      onChange={e => setEditingPost({ ...editingPost, title: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      placeholder="게시글 제목을 입력하세요"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">카테고리</label>
                      <select 
                        value={editingPost.category || '프로젝트'}
                        onChange={e => setEditingPost({ ...editingPost, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      >
                        <option value="프로젝트">프로젝트</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">이미지 URL</label>
                      <input 
                        type="text" 
                        value={editingPost.image_url || ''}
                        onChange={e => setEditingPost({ ...editingPost, image_url: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">작성월</label>
                    <input 
                      type="month" 
                      value={editingPost.created_at ? new Date(editingPost.created_at).toISOString().substring(0, 7) : ''}
                      onChange={e => {
                        const [year, month] = e.target.value.split('-').map(Number);
                        const d = new Date(editingPost.created_at || new Date());
                        d.setFullYear(year);
                        d.setMonth(month - 1);
                        d.setDate(1); // Default to 1st of the month
                        setEditingPost({ ...editingPost, created_at: d.toISOString() });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">내용</label>
                    <textarea 
                      value={editingPost.content || ''}
                      onChange={e => setEditingPost({ ...editingPost, content: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      rows={6}
                      placeholder="게시글 내용을 입력하세요"
                    />
                  </div>
                  <button 
                    onClick={() => onSavePost(editingPost)}
                    disabled={!editingPost.title || !editingPost.content}
                    className="w-full py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {editingPost.id ? '수정 완료' : '게시하기'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Menu Editor Modal */}
      <AnimatePresence>
        {editingMenu && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingMenu(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold">{editingMenu.id ? '메뉴 수정' : '새 메뉴 추가'}</h3>
                  <button onClick={() => setEditingMenu(null)} className="p-2 hover:bg-slate-100 rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">메뉴 이름</label>
                    <input 
                      type="text" 
                      value={editingMenu.label}
                      onChange={e => setEditingMenu({ ...editingMenu, label: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      placeholder="예: 회사소개"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">링크 (URL)</label>
                      <input 
                        type="text" 
                        value={editingMenu.link}
                        onChange={e => setEditingMenu({ ...editingMenu, link: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                        placeholder="예: #about 또는 /page"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">섹션 타입</label>
                      <select 
                        value={editingMenu.type}
                        onChange={e => setEditingMenu({ ...editingMenu, type: e.target.value as any })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      >
                        <option value="link">단순 링크</option>
                        <option value="about">회사소개 섹션</option>
                        <option value="services">사업영역 섹션</option>
                        <option value="stats">통계/실적 섹션</option>
                        <option value="posts">뉴스/프로젝트 섹션</option>
                        <option value="contact">고객문의 섹션</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">상위 메뉴</label>
                      <select 
                        value={editingMenu.parent_id || ''}
                        onChange={e => setEditingMenu({ ...editingMenu, parent_id: e.target.value ? parseInt(e.target.value) : undefined })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      >
                        <option value="">없음 (최상위 메뉴)</option>
                        {menus.filter(m => !m.parent_id && m.id !== editingMenu.id).map(m => (
                          <option key={m.id} value={m.id}>{m.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">정렬 순서</label>
                      <input 
                        type="number" 
                        value={editingMenu.order_index}
                        onChange={e => setEditingMenu({ ...editingMenu, order_index: parseInt(e.target.value) })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-red-600 focus:ring-0 transition-all"
                      />
                    </div>
                  </div>

                  {/* Dynamic Content Editor based on Type */}
                  <div className="space-y-4 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-sm">섹션 상세 설정</h4>
                      <div className="flex gap-2">
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 rounded-full bg-white border border-slate-300" style={{ backgroundColor: JSON.parse(editingMenu.content || '{}').bgColor || '#ffffff' }} />
                          <input 
                            type="color" 
                            value={JSON.parse(editingMenu.content || '{}').bgColor || '#ffffff'}
                            onChange={e => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, bgColor: e.target.value }) });
                            }}
                            className="w-4 h-4 opacity-0 absolute cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    {editingMenu.type === 'about' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">섹션 타이틀</label>
                          <input 
                            type="text" 
                            value={JSON.parse(editingMenu.content || '{}').title || ''}
                            onChange={e => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, title: e.target.value }) });
                            }}
                            className="w-full px-4 py-2 rounded-lg bg-white border-slate-200 text-sm"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">상세 설명</label>
                          <textarea 
                            value={JSON.parse(editingMenu.content || '{}').text || ''}
                            onChange={e => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, text: e.target.value }) });
                            }}
                            className="w-full px-4 py-2 rounded-lg bg-white border-slate-200 text-sm"
                            rows={4}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">이미지 URL</label>
                          <input 
                            type="text" 
                            value={JSON.parse(editingMenu.content || '{}').image || ''}
                            onChange={e => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, image: e.target.value }) });
                            }}
                            className="w-full px-4 py-2 rounded-lg bg-white border-slate-200 text-sm"
                            placeholder="https://..."
                          />
                        </div>
                      </div>
                    )}

                    {editingMenu.type === 'services' && (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">사업영역 목록</label>
                          <button 
                            onClick={() => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              const items = prev.items || [];
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, items: [...items, { title: '새 사업', desc: '설명', icon: 'Zap' }] }) });
                            }}
                            className="p-1 bg-white rounded-lg border border-slate-200 text-red-600"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                          {(JSON.parse(editingMenu.content || '{}').items || []).map((item: any, idx: number) => (
                            <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200 space-y-2 relative group">
                              <button 
                                onClick={() => {
                                  const prev = JSON.parse(editingMenu.content || '{}');
                                  const items = prev.items.filter((_: any, i: number) => i !== idx);
                                  setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, items }) });
                                }}
                                className="absolute top-2 right-2 p-1 text-slate-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                              <input 
                                type="text" 
                                value={item.title}
                                onChange={e => {
                                  const prev = JSON.parse(editingMenu.content || '{}');
                                  prev.items[idx].title = e.target.value;
                                  setEditingMenu({ ...editingMenu, content: JSON.stringify(prev) });
                                }}
                                className="w-full px-2 py-1 font-bold text-sm border-b border-slate-100 focus:border-red-600 outline-none"
                                placeholder="사업명"
                              />
                              <textarea 
                                value={item.desc}
                                onChange={e => {
                                  const prev = JSON.parse(editingMenu.content || '{}');
                                  prev.items[idx].desc = e.target.value;
                                  setEditingMenu({ ...editingMenu, content: JSON.stringify(prev) });
                                }}
                                className="w-full px-2 py-1 text-xs text-slate-500 border-b border-slate-100 focus:border-red-600 outline-none"
                                rows={2}
                                placeholder="설명"
                              />
                              <select 
                                value={item.icon}
                                onChange={e => {
                                  const prev = JSON.parse(editingMenu.content || '{}');
                                  prev.items[idx].icon = e.target.value;
                                  setEditingMenu({ ...editingMenu, content: JSON.stringify(prev) });
                                }}
                                className="w-full px-2 py-1 text-xs bg-slate-50 rounded border-none"
                              >
                                <option value="Zap">Zap (전기)</option>
                                <option value="Globe">Globe (글로벌/환경)</option>
                                <option value="Palette">Palette (디자인/기술)</option>
                                <option value="Briefcase">Briefcase (사업)</option>
                                <option value="BarChart3">Chart (실적)</option>
                                <option value="TrendingDown">TrendingDown (절감)</option>
                                <option value="Sun">Sun (태양광)</option>
                              </select>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {editingMenu.type === 'stats' && (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">통계/실적 목록</label>
                          <button 
                            onClick={() => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              const items = prev.items || [];
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, items: [...items, { label: '항목', value: '0' }] }) });
                            }}
                            className="p-1 bg-white rounded-lg border border-slate-200 text-red-600"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {(JSON.parse(editingMenu.content || '{}').items || []).map((item: any, idx: number) => (
                            <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200 space-y-2 relative group">
                              <button 
                                onClick={() => {
                                  const prev = JSON.parse(editingMenu.content || '{}');
                                  const items = prev.items.filter((_: any, i: number) => i !== idx);
                                  setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, items }) });
                                }}
                                className="absolute top-1 right-1 p-1 text-slate-300 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-all"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                              <input 
                                type="text" 
                                value={item.label}
                                onChange={e => {
                                  const prev = JSON.parse(editingMenu.content || '{}');
                                  prev.items[idx].label = e.target.value;
                                  setEditingMenu({ ...editingMenu, content: JSON.stringify(prev) });
                                }}
                                className="w-full px-2 py-1 text-xs font-bold border-b border-slate-100 focus:border-red-600 outline-none"
                                placeholder="라벨"
                              />
                              <input 
                                type="text" 
                                value={item.value}
                                onChange={e => {
                                  const prev = JSON.parse(editingMenu.content || '{}');
                                  prev.items[idx].value = e.target.value;
                                  setEditingMenu({ ...editingMenu, content: JSON.stringify(prev) });
                                }}
                                className="w-full px-2 py-1 text-lg font-bold text-red-600 border-b border-slate-100 focus:border-red-600 outline-none"
                                placeholder="값"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {editingMenu.type === 'posts' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">표시할 카테고리</label>
                          <select 
                            value={JSON.parse(editingMenu.content || '{}').category || ''}
                            onChange={e => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, category: e.target.value }) });
                            }}
                            className="w-full px-4 py-2 rounded-lg bg-white border-slate-200 text-sm"
                          >
                            <option value="">전체 게시글</option>
                            <option value="뉴스">뉴스</option>
                            <option value="사업분야">사업분야</option>
                            <option value="프로젝트">프로젝트</option>
                            <option value="공지사항">공지사항</option>
                            <option value="시공사례">시공사례</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">표시 개수</label>
                          <input 
                            type="number" 
                            value={JSON.parse(editingMenu.content || '{}').limit || 6}
                            onChange={e => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, limit: parseInt(e.target.value) }) });
                            }}
                            className="w-full px-4 py-2 rounded-lg bg-white border-slate-200 text-sm"
                          />
                        </div>
                      </div>
                    )}

                    {editingMenu.type === 'contact' && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">섹션 타이틀</label>
                          <input 
                            type="text" 
                            value={JSON.parse(editingMenu.content || '{}').title || ''}
                            onChange={e => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, title: e.target.value }) });
                            }}
                            className="w-full px-4 py-2 rounded-lg bg-white border-slate-200 text-sm"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase">상세 설명</label>
                          <textarea 
                            value={JSON.parse(editingMenu.content || '{}').text || ''}
                            onChange={e => {
                              const prev = JSON.parse(editingMenu.content || '{}');
                              setEditingMenu({ ...editingMenu, content: JSON.stringify({ ...prev, text: e.target.value }) });
                            }}
                            className="w-full px-4 py-2 rounded-lg bg-white border-slate-200 text-sm"
                            rows={3}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={() => onSaveMenu(editingMenu)}
                    className="w-full py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                  >
                    저장하기
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
