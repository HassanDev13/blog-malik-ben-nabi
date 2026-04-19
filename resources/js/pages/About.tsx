import ArabicLayout from '@/layouts/ArabicLayout';
import { Head } from '@inertiajs/react';

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const ScaleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"></path>
        <path d="M7 21h10"></path>
        <path d="M12 3v18"></path>
        <path d="M3 7h18"></path>
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
);

const SmartphoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>
        <path d="M12 18h.01"></path>
    </svg>
);

export default function About() {
    return (
        <ArabicLayout>
            <Head title="من نكون - الكرسي العلمي مالك بن نبي" />
            
            <section className="bg-white pt-32 pb-24 border-b border-slate-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[#0C266A]/5 to-transparent pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-6 relative text-center">
                    <h2 className="text-[#916927] font-black tracking-widest uppercase text-sm mb-6">التعريف بالكرسي</h2>
                    <h1 className="text-5xl md:text-7xl font-black text-[#0C266A] mb-8 leading-tight">
                        مشروع فكري <br /> <span className="text-[#916927] italic">لنهضة حضارية معاصرة</span>
                    </h1>
                    <p className="text-xl text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed italic">"الكرسي العلمي مالك بن نبي مبادرة تهدف إلى دراسة، نشر وتحديث فكر مالك بن نبي."</p>
                </div>
            </section>

            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-40">
                    <div className="order-2 md:order-1">
                        <div className="w-16 h-2 bg-[#916927] rounded-full mb-8"></div>
                        <h2 className="text-4xl font-black text-[#0C266A] mb-8 leading-tight">الرؤية والرسالة</h2>
                        <div className="space-y-6 text-slate-600 text-lg font-medium leading-[2]">
                            <p>يعمل الكرسي العلمي على توفير إطار أكاديمي منظم لاستكشاف أفكار مالك بن نبي وتطبيقاتها على التحديات المعاصرة التي تواجه العالم الإسلامي والإنسان الحديث بشكل عام.</p>
                            <p>نحن نؤمن بأن فكر مالك بن نبي لا يزال يمتلك الفاعلية اللازمة لتفسير الظواهر الحضارية الراهنة، شريطة إعادة قراءته بمنظور نقدي حديث يواكب العصر.</p>
                        </div>
                    </div>
                    <div className="order-1 md:order-2 relative">
                        <div className="aspect-[4/5] bg-slate-100 rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white">
                             <img src="/image/mlkbnnabi2.png" className="w-full h-full object-cover shadow-2xl transition-all duration-1000" alt="Malek Bennabi" />
                        </div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#0C266A] rounded-[3rem] flex items-center justify-center text-white text-center p-8 shadow-2xl border-4 border-white rotate-6">
                            <span className="text-xl font-black leading-relaxed">بناء منطق <br/><span className="text-[#FAAF41]">العمل والحركة</span></span>
                        </div>
                    </div>
                </div>

                <div className="mb-40">
                    <h2 className="text-4xl font-black text-[#0C266A] text-center mb-20">أهداف الكرسي العلمي</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: 'إعادة القراءة الحديثة', desc: 'استكشاف نصوص مالك بن نبي بمنظور العصر الحالي وأدواته التحليلية.', icon: <SearchIcon /> },
                            { title: 'التحليل العلمي النقدي', desc: 'تقديم دراسات محكمة تفكك بنية الفكر الحضاري وتطوره.', icon: <ScaleIcon /> },
                            { title: 'الفضاء العلمي المشترك', desc: 'خلق بيئة تفاعلية للطلبة والباحثين لتبادل الرؤى حول شروط النهضة.', icon: <UsersIcon /> },
                            { title: 'التحول الرقمي المعرفي', desc: 'تطوير منصات وأدوات رقمية تجعل الفكر الحضاري متاحاً بلمسة زر.', icon: <SmartphoneIcon /> },
                        ].map((item, i) => (
                            <div key={i} className="p-12 bg-slate-50 rounded-[3rem] border border-transparent hover:border-[#916927]/30 transition-all hover:bg-white hover:shadow-2xl group flex gap-8 items-start">
                                <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-[#0C266A] mb-4">{item.title}</h3>
                                    <p className="text-slate-500 font-bold leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-[#0C266A] rounded-[4rem] p-20 text-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl font-black text-white mb-8">هل ترغب في المساهمة العلمية؟</h2>
                        <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-12 leading-relaxed">نرحب بجميع الباحثين والمهتمين الذين يملكون شغفاً بدراسة القضايا الحضارية وفكر مالك بن نبي.</p>
                        <div className="flex justify-center gap-6">
                            <a href="/join-us" className="bg-[#FAAF41] text-[#0C266A] px-12 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-xl shadow-orange-900/20">انضم للفريق العلمي</a>
                        </div>
                    </div>
                </div>
            </section>
        </ArabicLayout>
    );
}
