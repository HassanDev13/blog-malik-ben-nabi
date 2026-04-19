import { Link } from '@inertiajs/react';
import React, { ReactNode } from 'react';

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
);

const YoutubeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.42 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.42-5.58z"></path>
        <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon>
    </svg>
);

export default function ArabicLayout({ children }: { children: ReactNode }) {
    return (
        <div dir="rtl" className="min-h-screen bg-white font-['IBM_Plex_Sans_Arabic'] antialiased text-right text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
            {/* Navigation - Academic Style */}
            <nav className="fixed top-0 inset-x-0 h-24 bg-white/95 backdrop-blur-md border-b border-slate-100 z-[100] transition-all duration-300">
                <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
                    <div className="flex items-center gap-10">
                        <Link href="/" className="flex flex-col">
                            <span className="text-xl font-black text-[#0C266A] tracking-tighter leading-none">الكرسي العلمي</span>
                            <span className="text-2xl font-black text-[#916927] tracking-tight">مالك بن نبي</span>
                        </Link>
                        <div className="hidden lg:flex items-center gap-8 mr-6">
                            {[
                                { name: 'الرئيسية', url: '/' },
                                { name: 'من نحن', url: '/about' },
                                { name: 'المقالات', url: '/blog' },
                                { name: 'الأخبار', url: '/news' },
                                { name: 'انضم إلينا', url: '/join-us' },
                            ].map((item) => (
                                <Link 
                                    key={item.url} 
                                    href={item.url}
                                    className={`text-sm font-bold transition-colors hover:text-[#916927] ${window.location.pathname === item.url ? 'text-[#0C266A] border-b-2 border-[#916927] pb-1' : 'text-slate-500'}`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link 
                            href="/contact" 
                            className="text-sm font-bold text-slate-500 hover:text-[#0C266A] ml-6"
                        >
                            تواصل معنا
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Page Content */}
            <main className="pt-24">{children}</main>

            {/* Academic Footer */}
            <footer className="bg-[#0C266A] text-white mt-32">
                <div className="max-w-7xl mx-auto px-6 py-24">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
                        <div className="md:col-span-2">
                            <h3 className="text-2xl font-black mb-8">
                                <span className="text-white">الكرسي العلمي </span>
                                <span className="text-[#FAAF41]">مالك بن نبي</span>
                            </h3>
                            <p className="text-blue-100/70 text-lg leading-relaxed max-w-md font-medium mb-10">مبادرة تهدف إلى دراسة ونشر وتحديث فكر مالك بن نبي، عبر توفير إطار أكاديمي منظم لاستكشاف أفكاره وتطبيقاتها.</p>
                            
                            {/* Social Icons */}
                            <div className="flex gap-4">
                                <a href="#" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FAAF41] hover:text-[#0C266A] transition-all duration-300">
                                    <FacebookIcon />
                                </a>
                                <a href="#" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FAAF41] hover:text-[#0C266A] transition-all duration-300">
                                    <InstagramIcon />
                                </a>
                                <a href="#" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FAAF41] hover:text-[#0C266A] transition-all duration-300">
                                    <YoutubeIcon />
                                </a>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-[#FAAF41] mb-8 uppercase tracking-wider text-sm">روابط سريعة</h4>
                            <ul className="space-y-4">
                                <li><Link href="/blog" className="text-blue-100 hover:text-white transition font-medium">أحدث الدراسات</Link></li>
                                <li><Link href="/news" className="text-blue-100 hover:text-white transition font-medium">أخبار الكرسي</Link></li>
                                <li><Link href="/join-us" className="text-blue-100 hover:text-white transition font-medium">المساهمة العلمية</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-[#FAAF41] mb-8 uppercase tracking-wider text-sm">اتصال</h4>
                            <ul className="space-y-4">
                                <li className="text-blue-100 font-medium">contact@bennabichair.dz</li>
                                <li className="text-blue-200/50 text-sm">قسنطينة، الجزائر</li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-24 pt-8 border-t border-blue-800 flex flex-col md:flex-row justify-between items-center gap-4 text-blue-300/40 text-sm font-medium">
                        <p>&copy; 2026 الكرسي العلمي مالك بن نبي. جميع الحقوق محفوظة.</p>
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-white transition">سياسة الخصوصية</a>
                            <a href="#" className="hover:text-white transition">الأثر الدراسي</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
