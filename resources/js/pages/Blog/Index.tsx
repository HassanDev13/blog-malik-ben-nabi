import ArabicLayout from '@/layouts/ArabicLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Index({ posts, categories }: any) {
    const { data, setData, get } = useForm({
        search: new URLSearchParams(window.location.search).get('search') || '',
        category_id: new URLSearchParams(window.location.search).get('category_id') || '',
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        get('/blog');
    };

    return (
        <ArabicLayout>
            <Head title="المقالات - أرشيف المعرفة" />

            {/* Modern Header with Integrated Filter */}
            <div className="bg-white border-b border-slate-100 pt-32 pb-24 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-50/50 via-transparent to-transparent opacity-70"></div>
                
                <div className="max-w-7xl mx-auto px-6 relative text-center">
                    <h1 className="text-5xl md:text-6xl font-black text-[#0C266A] mb-8 tracking-tight italic">أرشيف <span className="text-[#916927] not-italic">المعرفة</span></h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium">مستودع متكامل للمقالات العلمية والبحوث الفكرية المعاصرة.</p>
                    
                    {/* Unified Search & Category Bar */}
                    <form onSubmit={handleSearch} className="max-w-4xl mx-auto bg-white p-2 rounded-[2.5rem] shadow-2xl shadow-[#0C266A]/10 border border-slate-100 flex flex-col md:flex-row items-center gap-2 group">
                        <div className="flex-1 w-full relative">
                            <input
                                type="text"
                                placeholder="ابحث عن موضوع، كاتب، أو كلمة مفتاحية..."
                                className="w-full h-16 px-8 rounded-3xl border-transparent bg-transparent focus:ring-0 focus:border-transparent text-lg font-bold text-[#0C266A] placeholder:text-slate-300"
                                value={data.search}
                                onChange={e => setData('search', e.target.value)}
                            />
                        </div>
                        
                        <div className="w-full md:w-64 h-16 bg-slate-50 rounded-2xl flex items-center px-4">
                            <select 
                                className="w-full bg-transparent border-transparent focus:ring-0 focus:border-transparent font-black text-[#0C266A]/70"
                                value={data.category_id}
                                onChange={e => setData('category_id', e.target.value)}
                            >
                                <option value="">كل التصنيفات</option>
                                {categories.map((cat: any) => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>

                        <button type="submit" className="w-full md:w-auto h-16 bg-[#0C266A] text-white px-12 rounded-[1.8rem] font-black hover:bg-[#081b4d] transition-all shadow-xl shadow-blue-900/20 whitespace-nowrap">ابحث الآن</button>
                    </form>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-24">
                {/* Main Feed - Now Full Width */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {posts.data.map((post: any) => (
                        <Link href={`/blog/${post.slug}`} key={post.id} className="group">
                            <div className="flex flex-col h-full bg-white rounded-[3rem] border border-slate-50 shadow-sm transition-all duration-500 hover:shadow-2xl hover:border-[#916927]/20 hover:-translate-y-2 relative overflow-hidden group">
                                <div className="h-72 overflow-hidden relative">
                                    <img src={post.image_url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                                    <div className="absolute top-6 right-6">
                                        <span className="bg-white/95 backdrop-blur-sm text-[#0C266A] text-xs font-black px-5 py-2.5 rounded-full uppercase tracking-widest shadow-lg">{post.category?.name}</span>
                                    </div>
                                </div>
                                <div className="p-10 flex flex-col flex-1">
                                    <div className="text-slate-400 text-xs font-black mb-6 flex items-center gap-3">
                                        <span className="w-10 h-[2px] bg-[#916927]"></span>
                                        {new Date(post.published_at).toLocaleDateString('ar-DZ')}
                                    </div>
                                    <h3 className="text-2xl font-black text-[#0C266A] group-hover:text-[#916927] transition-colors mb-6 line-clamp-2 leading-tight">{post.title}</h3>
                                    <p className="text-slate-500 line-clamp-3 mb-10 leading-relaxed font-bold opacity-80">{post.content?.replace(/<[^>]*>?/gm, '').substring(0, 150)}...</p>
                                    
                                    <div className="mt-auto flex items-center justify-between pt-8 border-t border-slate-50">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-[#0C266A] text-white flex items-center justify-center font-black shadow-lg">{post.author?.name?.charAt(0)}</div>
                                            <span className="text-sm font-black text-slate-700">{post.author?.name}</span>
                                        </div>
                                        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-[#916927] group-hover:bg-[#916927] group-hover:text-white transition-all transform group-hover:-rotate-45 shadow-sm">&larr;</div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Modern Pagination */}
                <div className="mt-32 flex justify-center gap-4">
                        {posts.links.map((link: any, i: number) => (
                        <Link 
                            key={i} 
                            href={link.url || '#'} 
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`min-w-[3.5rem] h-14 flex items-center justify-center rounded-2xl transition-all font-black text-sm px-4 ${link.active ? 'bg-[#0C266A] text-white shadow-2xl shadow-blue-900/20 scale-110' : 'bg-white border border-slate-100 text-slate-400 hover:border-[#916927] hover:text-[#916927]'} ${!link.url && 'opacity-30 pointer-events-none'}`}
                        />
                        ))}
                </div>
            </div>
        </ArabicLayout>
    );
}
