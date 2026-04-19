import ArabicLayout from '@/layouts/ArabicLayout';
import { Head, Link } from '@inertiajs/react';

const BookOpenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
    </svg>
);

const GlobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
);

export default function Welcome({ featuredPosts, recentPosts, news }: any) {
    return (
        <ArabicLayout>
            <Head title="الكرسي العلمي مالك بن نبي" />
            
            {/* 1. Academic Hero Section */}
            <section className="relative overflow-hidden bg-white pt-24 pb-32">
                <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[#0C266A]/5 to-transparent pointer-events-none"></div>
                
                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="flex flex-col md:flex-row items-center gap-20">
                        <div className="flex-1">
                            <h2 className="text-[#916927] font-black tracking-widest uppercase text-sm mb-6 flex items-center gap-4">
                                <span className="w-12 h-1 bg-[#916927]"></span>
                                الميثاق البصري 2025
                            </h2>
                            <h1 className="text-5xl md:text-7xl font-black text-[#0C266A] leading-[1.1] mb-10">
                                الكرسي العلمي <br /> 
                                <span className="text-[#916927] italic">مالك بن نبي</span>
                            </h1>
                            <div className="bg-[#0C266A]/5 border-r-8 border-[#916927] p-8 mb-12 rounded-l-3xl">
                                <p className="text-2xl text-[#0C266A] font-black leading-relaxed italic mb-4">
                                    "إن الذي ينقص المسلم ليس منطق الفكرة، ولكن منطق العمل والحركة"
                                </p>
                                <cite className="text-[#916927] font-bold text-lg not-italic">— مالك بن نبي</cite>
                            </div>
                            <div className="flex flex-wrap gap-6">
                                <Link href="/blog" className="bg-[#0C266A] text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-[#081b4d] transition shadow-2xl shadow-blue-900/20">تصفح الدراسات</Link>
                                <Link href="/about" className="bg-white text-[#0C266A] border-2 border-[#0C266A] px-10 py-5 rounded-2xl font-black text-lg hover:bg-[#0C266A]/5 transition">تعرف علينا</Link>
                            </div>
                        </div>
                        <div className="flex-1 relative hidden md:block">
                            <div className="w-[500px] h-[550px] bg-slate-100 rounded-[4rem] rotate-3 overflow-hidden shadow-2xl border-8 border-white">
                                <img src="/image/mlkbnnabi.png" className="w-full h-full object-cover" alt="Malek Bennabi" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Standardized News Section */}
            {news && news.length > 0 && (
                <section className="pb-32 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex justify-between items-end mb-16">
                            <div>
                                <h3 className="text-[#916927] font-black mb-4 flex items-center gap-3">
                                    <span className="w-8 h-1 bg-[#916927]"></span>
                                    المستجدات والإعلانات
                                </h3>
                                <h2 className="text-4xl font-black text-[#0C266A]">آخر أخبار الكرسي العلمي</h2>
                            </div>
                            <Link href="/news" className="text-[#916927] font-black hover:tracking-widest transition-all">جميع المستجدات &larr;</Link>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {news.map((item: any) => (
                                <Link key={item.id} href={`/blog/${item.slug}`} className="group">
                                    <div className="bg-slate-50 rounded-[3rem] p-4 h-full border border-transparent hover:border-[#916927]/20 hover:bg-white hover:shadow-2xl transition-all duration-500">
                                        <div className="h-56 rounded-[2.5rem] overflow-hidden mb-6">
                                            <img src={item.image_url} className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="" />
                                        </div>
                                        <div className="px-4 pb-4 text-center">
                                            <div className="flex items-center justify-center gap-2 mb-4">
                                                <span className="text-[10px] font-black text-[#FAAF41] bg-[#0C266A] px-3 py-1 rounded-full uppercase tracking-tighter">إعلان رسمي</span>
                                                <span className="text-[10px] font-bold text-slate-400">{new Date(item.published_at).toLocaleDateString('ar-DZ')}</span>
                                            </div>
                                            <h4 className="text-xl font-black text-[#0C266A] line-clamp-2 leading-tight group-hover:text-[#916927] transition-colors">{item.title}</h4>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 3. Who We Are Section - Updated Background to White */}
            <section className="py-32 bg-white relative overflow-hidden border-t border-slate-50">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#916927]/5 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none"></div>
                
                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <div className="lg:col-span-5">
                            <h3 className="text-[#916927] font-black mb-6 flex items-center gap-3">
                                <span className="w-8 h-1 bg-[#916927]"></span>
                                عن الكرسي العلمي
                            </h3>
                            <h2 className="text-5xl font-black text-[#0C266A] mb-10 leading-[1.2]">
                                منارة الفكر <br /> <span className="text-[#916927]">الحضاري المعاصر</span>
                            </h2>
                            <p className="text-xl text-slate-600 leading-relaxed font-medium mb-12 opacity-90">
                                الكرسي العلمي مالك بن نبي مبادرة تهدف إلى دراسة، نشر وتحديث فكر مالك بن نبي، عبر توفير إطار أكاديمي منظم لاستكشاف أفكاره وتطبيقاتها على التحديات المعاصرة.
                            </p>
                            
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col items-center text-center shadow-sm group">
                                    <div className="mb-6 p-4 bg-white rounded-2xl group-hover:bg-[#916927] group-hover:text-white transition-all shadow-sm">
                                        <BookOpenIcon />
                                    </div>
                                    <div className="text-[#0C266A] font-black text-sm">إطار أكاديمي</div>
                                </div>
                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex flex-col items-center text-center shadow-sm group">
                                    <div className="mb-6 p-4 bg-white rounded-2xl group-hover:bg-[#916927] group-hover:text-white transition-all shadow-sm">
                                        <GlobeIcon />
                                    </div>
                                    <div className="text-[#0C266A] font-black text-sm">تحليل معاصر</div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { title: 'إعادة القراءة', desc: 'قراءة فكر مالك بن نبي من منظور نقدي حديث يواكب العصر.', icon: '01' },
                                { title: 'التحليل العلمي', desc: 'تقديم تحليل منهجي لمؤلفاته وأفكاره وتأثيرها الحضاري.', icon: '02' },
                                { title: 'الفضاء العلمي', desc: 'توفير بيئة تفاعلية للباحثين والطلبة للتبادل المعرفي.', icon: '03' },
                                { title: 'الأدوات الرقمية', desc: 'استخدام التكنولوجيا لتعزيز انتشار الفكر الحضاري عالمياً.', icon: '04' },
                            ].map((goal, i) => (
                                <div key={i} className="group p-10 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-[#916927]/20 hover:bg-white hover:-translate-y-2 transition-all duration-500">
                                    <div className="w-12 h-12 rounded-2xl bg-white text-[#0C266A] flex items-center justify-center font-black text-lg mb-8 group-hover:bg-[#FAAF41] group-hover:text-[#0C266A] transition-colors shadow-sm">
                                        {goal.icon}
                                    </div>
                                    <h3 className="text-2xl font-black text-[#0C266A] mb-4 group-hover:text-[#916927] transition-colors">{goal.title}</h3>
                                    <p className="text-slate-500 font-bold leading-relaxed text-sm opacity-80">{goal.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Featured Studies Section */}
            <section className="py-32 bg-white border-t border-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-between items-end mb-16">
                        <div>
                            <h3 className="text-[#916927] font-black mb-4 flex items-center gap-3">
                                <span className="w-8 h-1 bg-[#916927]"></span>
                                الدراسات العلمية
                            </h3>
                            <h2 className="text-5xl font-black text-[#0C266A]">أحدث البحوث المنشورة</h2>
                        </div>
                        <Link href="/blog" className="text-[#916927] font-black hover:tracking-widest transition-all">مشاهدة الأرشيف العلمي &larr;</Link>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {featuredPosts.map((post: any) => (
                            <Link key={post.id} href={`/blog/${post.slug}`} className="group">
                                <div className="bg-slate-50 rounded-[3rem] p-4 h-full border border-transparent hover:border-[#916927]/20 hover:bg-white hover:shadow-2xl transition-all duration-500">
                                    <div className="h-64 rounded-[2.5rem] overflow-hidden mb-8">
                                        <img src={post.image_url} className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="" />
                                    </div>
                                    <div className="px-4 pb-4">
                                        <div className="flex items-center gap-4 text-xs font-black text-[#916927] uppercase tracking-widest mb-6">
                                            <span className="bg-[#0C266A]/5 px-4 py-2 rounded-full">{post.category?.name}</span>
                                            <span className="w-2 h-2 rounded-full bg-[#FAAF41]"></span>
                                            {new Date(post.published_at).toLocaleDateString('ar-DZ')}
                                        </div>
                                        <h3 className="text-2xl font-black text-[#0C266A] mb-6 line-clamp-2 leading-tight group-hover:text-[#916927] transition-colors">{post.title}</h3>
                                        <div className="flex items-center gap-3 pt-6 border-t border-slate-100">
                                            <div className="w-10 h-10 rounded-xl bg-[#0C266A] text-white flex items-center justify-center font-black">{post.author?.name?.charAt(0)}</div>
                                            <span className="text-sm font-bold text-slate-500">{post.author?.name}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </ArabicLayout>
    );
}
