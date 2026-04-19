import ArabicLayout from '@/layouts/ArabicLayout';
import { Head } from '@inertiajs/react';

const PenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path>
        <path d="m15 5 4 4"></path>
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <path d="M20 6 9 17l-5-5"></path>
    </svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
);

export default function JoinUs() {
    return (
        <ArabicLayout>
            <Head title="انضم للفريق العلمي - الكرسي العلمي مالك بن نبي" />
            
            <section className="bg-slate-50 pt-32 pb-24 border-b border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#916927]/5 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-6 relative">
                    <h2 className="text-[#916927] font-black tracking-widest uppercase text-sm mb-6">فرص العطاء العلمي</h2>
                    <h1 className="text-5xl md:text-6xl font-black text-[#0C266A] mb-8 leading-tight">كيف تساهم في <br /> <span className="text-[#916927] italic">بناء الوعي الحضاري؟</span></h1>
                    <p className="text-xl text-slate-500 max-w-2xl font-medium leading-relaxed">نفتح الأبواب لكل العقول المبدعة والباحثين الطموحين للمساهمة في تطوير فكر مالك بن نبي وإيصاله للأجيال القادمة.</p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto py-24 px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    <div className="space-y-12">
                        {[
                            { title: 'كتابة الدراسات والمقالات', desc: 'شاركنا أبحاثك ومقالاتك الفكرية ليتم نشرها باسمك في أرشيف الكرسي العلمي.', icon: <PenIcon />, color: 'blue' },
                            { title: 'التدقيق العلمي والمراجعة', desc: 'انضم للجنة العلمية للمساهمة في مراجعة وتدقيق المحتوى وضمان رصانته.', icon: <CheckIcon />, color: 'gold' },
                            { title: 'تنظيم الفعاليات الأكاديمية', desc: 'ساهم في تنسيق الندوات، الورشات، والمؤتمرات الدولية التي يقيمها الكرسي.', icon: <CalendarIcon />, color: 'orange' },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-8 group">
                                <div className="flex-shrink-0 w-20 h-20 bg-white shadow-xl shadow-slate-200 border border-slate-50 rounded-[2rem] flex items-center justify-center group-hover:bg-[#0C266A] group-hover:text-white transition-all duration-300">
                                   <div className="group-hover:text-white">
                                        {item.icon}
                                   </div>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-[#0C266A] mb-4">{item.title}</h3>
                                    <p className="text-slate-500 font-bold leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-slate-50 relative">
                        <div className="absolute -top-10 -right-10 w-20 h-20 bg-[#FAAF41] rounded-full flex items-center justify-center text-[#0C266A] text-4xl shadow-2xl">✍️</div>
                        <h2 className="text-3xl font-black text-[#0C266A] mb-10">استمارة الترشح العلمي</h2>
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-sm font-black text-[#0C266A] mb-3 uppercase tracking-wider">الاسم الكامل</label>
                                    <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#0C266A]/5 transition-all font-bold" placeholder="الاسم واللقب" />
                                </div>
                                <div>
                                    <label className="block text-sm font-black text-[#0C266A] mb-3 uppercase tracking-wider">البريد الإلكتروني</label>
                                    <input type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#0C266A]/5 transition-all font-bold" placeholder="example@mail.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-black text-[#0C266A] mb-3 uppercase tracking-wider">مجال التخصص الأكاديمي</label>
                                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#0C266A]/5 transition-all font-bold">
                                    <option>الدراسات الحضارية</option>
                                    <option>الفلسفة والفكر</option>
                                    <option>العلوم الاجتماعية</option>
                                    <option>التكنولوجيا والذكاء الاصطناعي</option>
                                    <option>أخرى</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-black text-[#0C266A] mb-3 uppercase tracking-wider">لماذا ترغب في الانضمام للكرسي؟</label>
                                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-4 focus:ring-[#0C266A]/5 transition-all font-bold" placeholder="أخبرنا عن رؤيتك للمساهمة في فكر مالك بن نبي..."></textarea>
                            </div>
                            <button className="w-full bg-[#0C266A] text-white py-6 rounded-2xl font-black text-xl hover:bg-[#081b4d] transition shadow-2xl shadow-blue-900/20 active:scale-95">تقديم طلب الانضمام</button>
                        </form>
                    </div>
                </div>
            </div>
        </ArabicLayout>
    );
}
