import ArabicLayout from '@/layouts/ArabicLayout';
import { Head } from '@inertiajs/react';

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
);

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
);

const MapPinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#916927]">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>
);

export default function Contact() {
    return (
        <ArabicLayout>
            <Head title="تواصل معنا - الكرسي العلمي مالك بن نبي" />
            
            <section className="bg-white pt-32 pb-24 border-b border-slate-50 relative overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-[#0C266A]/5 to-transparent pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-6 relative">
                    <h2 className="text-[#916927] font-black tracking-widest uppercase text-sm mb-6">قنوات الاتصال</h2>
                    <h1 className="text-5xl md:text-6xl font-black text-[#0C266A] mb-8 leading-tight">نحن هنا <span className="text-[#916927] italic">لنسمع منك</span></h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">نرحب بكافة الاستفسارات الأكاديمية والمقترحات البحثية المتعلقة بكرسي مالك بن نبي.</p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto py-24 px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                    {[
                        { title: 'البريد الإلكتروني', detail: 'contact@bennabichair.dz', icon: <MailIcon /> },
                        { title: 'الهاتف / واتساب', detail: '+213 (0) 555 00 00 00', icon: <PhoneIcon /> },
                        { title: 'الموقع الفعلي', detail: 'قسنطينة، الجزائر', icon: <MapPinIcon /> },
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-12 rounded-[3.5rem] shadow-xl shadow-slate-200/50 border border-slate-50 text-center group hover:-translate-y-2 transition-all duration-300">
                            <div className="w-20 h-20 bg-slate-50 text-[#0C266A] rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:bg-[#0C266A] group-hover:text-white transition-colors">
                                <div className="group-hover:text-white">
                                    {item.icon}
                                </div>
                            </div>
                            <h3 className="font-black text-2xl text-[#0C266A] mb-4">{item.title}</h3>
                            <p className="text-slate-500 font-bold text-lg">{item.detail}</p>
                        </div>
                    ))}
                </div>

                <div className="max-w-4xl mx-auto bg-[#0C266A] p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl font-black text-white mb-4 text-center">أرسل لنا رسالة</h2>
                        <p className="text-blue-200 text-center mb-12 font-medium">سيقوم فريقنا العلمي بالرد عليك في أقرب وقت ممكن.</p>
                        
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-sm font-black text-blue-200 mb-3 uppercase tracking-wider">الاسم</label>
                                    <input type="text" className="w-full px-8 py-5 rounded-2xl bg-white/10 border-white/10 text-white placeholder:text-white/30 focus:bg-white/20 focus:ring-4 focus:ring-white/10 transition-all font-bold" placeholder="أدخل اسمك" />
                                </div>
                                <div>
                                    <label className="block text-sm font-black text-blue-200 mb-3 uppercase tracking-wider">البريد الإلكتروني</label>
                                    <input type="email" className="w-full px-8 py-5 rounded-2xl bg-white/10 border-white/10 text-white placeholder:text-white/30 focus:bg-white/20 focus:ring-4 focus:ring-white/10 transition-all font-bold" placeholder="email@domain.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-black text-blue-200 mb-3 uppercase tracking-wider">الموضوع</label>
                                <input type="text" className="w-full px-8 py-5 rounded-2xl bg-white/10 border-white/10 text-white placeholder:text-white/30 focus:bg-white/20 focus:ring-4 focus:ring-white/10 transition-all font-bold" placeholder="عنوان الرسالة" />
                            </div>
                            <div>
                                <label className="block text-sm font-black text-blue-200 mb-3 uppercase tracking-wider">الرسالة</label>
                                <textarea rows={6} className="w-full px-8 py-5 rounded-2xl bg-white/10 border-white/10 text-white placeholder:text-white/30 focus:bg-white/20 focus:ring-4 focus:ring-white/10 transition-all font-bold" placeholder="كيف يمكننا مساعدتكم؟"></textarea>
                            </div>
                            <button className="w-full bg-[#FAAF41] text-[#0C266A] py-6 rounded-2xl font-black text-xl hover:scale-[1.02] transition-transform shadow-2xl shadow-orange-900/20 active:scale-95">إرسال الرسالة</button>
                        </form>
                    </div>
                </div>
            </div>
        </ArabicLayout>
    );
}
