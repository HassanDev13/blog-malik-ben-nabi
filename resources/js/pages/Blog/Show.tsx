import ArabicLayout from '@/layouts/ArabicLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ post, relatedPosts }: any) {
    if (!post) return null;

    const isNews = post.type === 'news';

    return (
        <ArabicLayout>
            <Head title={post.title} />
            
            {/* Immersive Header */}
            <header className="relative h-[600px] w-full overflow-hidden">
                <img src={post.image_url} className="absolute inset-0 w-full h-full object-cover" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-[#0C266A]/40"></div>
                
                <div className="absolute bottom-0 inset-x-0">
                    <div className="max-w-4xl mx-auto px-6 pb-20">
                        <Link href={isNews ? "/news" : "/blog"} className="inline-flex items-center gap-2 text-[#0C266A] font-black mb-8 px-6 py-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl hover:gap-4 transition-all">
                            <span>&rarr;</span>
                            {isNews ? 'العودة للمستجدات' : 'العودة للمقالات'}
                        </Link>
                        
                        <div className="flex items-center gap-4 text-slate-700 font-bold mb-6">
                            <span className="bg-[#0C266A] text-[#FAAF41] px-5 py-2 rounded-xl text-xs uppercase tracking-widest shadow-lg">
                                {isNews ? 'إعلان رسمي' : post.category?.name}
                            </span>
                            <span className="w-1.5 h-1.5 bg-[#916927] rounded-full"></span>
                            <time className="font-black opacity-80">{new Date(post.published_at).toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                        </div>
                        
                        <h1 className="text-4xl md:text-6xl font-black text-[#0C266A] leading-[1.2] tracking-tight">{post.title}</h1>
                    </div>
                </div>
            </header>

            <div className="max-w-4xl mx-auto px-6 py-24 relative">
                {/* Author Spotlight */}
                <div className="flex items-center gap-8 mb-20 p-10 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm">
                    <div className="w-24 h-24 rounded-[2rem] bg-white border border-slate-200 flex items-center justify-center text-4xl font-black text-[#0C266A] shadow-inner">
                        {post.author?.name?.charAt(0)}
                    </div>
                    <div>
                        <div className="text-[#916927] text-xs font-black uppercase tracking-widest mb-2">بقلم الباحث</div>
                        <h3 className="text-3xl font-black text-[#0C266A]">{post.author?.name}</h3>
                        <p className="text-slate-500 font-bold italic opacity-80">عضو الهيئة العلمية بمنتدى الفكر الحضاري</p>
                    </div>
                </div>

                {/* Content with Superior Typography */}
                <div className="prose prose-2xl prose-slate max-w-none text-[#0C266A]/90 leading-[2.2] font-medium text-right font-['IBM_Plex_Sans_Arabic'] 
                    prose-headings:font-black prose-headings:text-[#0C266A] prose-headings:tracking-tight
                    prose-a:text-[#916927] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-[#0C266A] prose-strong:font-black
                    prose-img:rounded-[3rem] prose-img:shadow-2xl" 
                     dangerouslySetInnerHTML={{ __html: post.content }} 
                />

                {/* Related Section */}
                <div className="mt-32 pt-32 border-t border-slate-100">
                    <h3 className="text-4xl font-black text-[#0C266A] mb-16 flex items-center gap-6">
                        <span className="w-16 h-2 bg-[#916927] rounded-full"></span>
                        {isNews ? 'أخبار ومستجدات أخرى' : 'دراسات ومقالات ذات صلة'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {relatedPosts?.map((related: any) => (
                            <Link href={`/blog/${related.slug}`} key={related.id} className="group">
                                <div className="h-full bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-[#916927]/20 transition-all duration-500">
                                    <div className="h-44 rounded-[2rem] overflow-hidden mb-6 shadow-md">
                                        <img src={related.image_url} className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" alt="" />
                                    </div>
                                    <h4 className="text-lg font-black text-[#0C266A] group-hover:text-[#916927] line-clamp-2 leading-tight transition-colors">{related.title}</h4>
                                    <div className="flex items-center gap-2 mt-6">
                                        <span className="w-6 h-[1px] bg-slate-200"></span>
                                        <time className="text-[10px] text-slate-400 font-bold">{new Date(related.published_at).toLocaleDateString('ar-DZ')}</time>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </ArabicLayout>
    );
}
