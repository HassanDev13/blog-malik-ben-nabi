import ArabicLayout from '@/layouts/ArabicLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Index({ news }: any) {
    const { data, setData, get } = useForm({
        search: new URLSearchParams(window.location.search).get('search') || '',
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        get('/news');
    };

    return (
        <ArabicLayout>
            <Head title="المستجدات والإعلانات - الكرسي العلمي" />

            {/* Header with Integrated Search */}
            <div className="bg-white border-b border-slate-100 pt-32 pb-24 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-50/50 via-transparent to-transparent opacity-70"></div>
                
                <div className="max-w-7xl mx-auto px-6 relative text-center">
                    <h1 className="text-5xl md:text-6xl font-black text-[#0C266A] mb-8 tracking-tight italic">المستجدات <span className="text-[#916927] not-italic">&</span> الإعلانات</h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium">كن أول من يعلم بآخر الفعاليات، الندوات، والقرارات الرسمية لمنتدى الفكر.</p>
                    
                    {/* Unified Search Bar */}
                    <form onSubmit={handleSearch} className="max-w-2xl mx-auto bg-white p-2 rounded-[2.5rem] shadow-2xl shadow-[#0C266A]/10 border border-slate-100 flex flex-col md:flex-row items-center gap-2 group">
                        <div className="flex-1 w-full relative">
                            <input
                                type="text"
                                placeholder="ابحث في الأخبار والإعلانات..."
                                className="w-full h-16 px-8 rounded-3xl border-transparent bg-transparent focus:ring-0 focus:border-transparent text-lg font-bold text-[#0C266A] placeholder:text-slate-300"
                                value={data.search}
                                onChange={e => setData('search', e.target.value)}
                            />
                        </div>
                        <button type="submit" className="w-full md:w-auto h-16 bg-[#0C266A] text-white px-12 rounded-[1.8rem] font-black hover:bg-[#081b4d] transition-all shadow-xl shadow-blue-900/20 whitespace-nowrap">بحث</button>
                    </form>
                </div>
            </div>

            <div className="max-w-4xl mx-auto py-24 px-6">
                {/* Timeline style list but consistent with premium branding */}
                <div className="relative border-r-2 border-slate-100 pr-12 space-y-20">
                    {news.data.map((item: any) => (
                        <div key={item.id} className="relative group">
                            {/* Timeline Dot */}
                            <div className="absolute -right-[57px] top-4 w-4 h-4 rounded-full bg-white border-4 border-[#916927] shadow-[0_0_0_8px_rgba(145,105,39,0.1)] group-hover:bg-[#916927] transition-all duration-500"></div>
                            
                            <div className="flex flex-col md:flex-row gap-10 items-start p-8 rounded-[3rem] bg-slate-50 border border-transparent hover:border-[#916927]/20 hover:bg-white hover:shadow-2xl transition-all duration-500">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-6">
                                        <span className="bg-[#0C266A] text-[#FAAF41] text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">إعلان رسمي</span>
                                        <time className="text-sm text-slate-400 font-bold">{new Date(item.published_at).toLocaleDateString('ar-DZ', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                                    </div>
                                    <h2 className="text-3xl font-black text-[#0C266A] mb-6 group-hover:text-[#916927] transition-colors leading-tight">
                                        <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                                    </h2>
                                    <p className="text-slate-500 text-lg leading-loose line-clamp-3 mb-8 font-medium">
                                        {item.content?.replace(/<[^>]*>?/gm, '').substring(0, 200)}...
                                    </p>
                                    <Link href={`/blog/${item.slug}`} className="inline-flex items-center gap-3 text-[#916927] font-black group-hover:gap-5 transition-all">
                                        تفاصيل الخبر &larr;
                                    </Link>
                                </div>
                                {item.image_url && (
                                    <div className="w-full md:w-72 h-56 rounded-[2.5rem] overflow-hidden shadow-xl shadow-[#0C266A]/5 flex-shrink-0">
                                        <img src={item.image_url} className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" alt="" />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modern Pagination consistent with index screen */}
                <div className="mt-32 flex justify-center gap-4">
                        {news.links?.map((link: any, i: number) => (
                        <Link 
                            key={i} 
                            href={link.url || '#'} 
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`min-w-[3.25rem] h-13 flex items-center justify-center rounded-2xl transition-all font-black text-sm px-4 ${link.active ? 'bg-[#0C266A] text-white shadow-2xl shadow-blue-900/20 scale-110' : 'bg-white border border-slate-100 text-slate-400 hover:border-[#916927] hover:text-[#916927]'} ${!link.url && 'opacity-30 pointer-events-none'}`}
                        />
                        ))}
                </div>
            </div>
        </ArabicLayout>
    );
}
