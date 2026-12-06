const COPY = {
  ar: {
    navServices: 'الخدمات', navProcess: 'طريقة العمل', navPricing: 'الباقات', navFaq: 'الأسئلة الشائعة',
    switchTo: 'English', switchLabel: 'Switch to English', quote: 'اطلب عرض سعر',
    badge: '٤ خدمات: حلول IT • مواقع • تطبيقات موبايل • تسويق',
    h1a: 'كل احتياجاتك التقنية والتسويقية', h1b: 'تحت سقف واحد.',
    lead: 'في ERA⁴TECH بنقدم ٤ خدمات أساسية تحت سقف واحد: حلول IT، مواقع، تطبيقات موبايل، وتسويق رقمي. فريق واحد مسؤول عن كل حاجة من البداية للنهاية، بدل ما تتعامل مع أربع شركات.',
    ctaStart: 'ابدأ مشروعك', ctaServices: 'شوف خدماتنا',
    servicesH: 'خدماتنا', servicesP: 'من البنية التقنية لشركتك لحد ما عملاءك يلاقوك ويشتروا منك.',
    processH: 'طريقة العمل في ٤ خطوات', step: 'الخطوة',
    pricingH: 'الباقات', pricingP: 'السعر بيتحدد حسب حجم واحتياجات كل مشروع. ابعتلنا التفاصيل وهنبعتلك عرض سعر مجاني.', choose: 'اطلب عرض سعر',
    faqH: 'الأسئلة الشائعة',
    contactH: 'عندك مشروع أو مشكلة تقنية؟', contactP: 'ابعتلنا التفاصيل وهنرد عليك بعرض سعر وخطة تنفيذ خلال 24 ساعة.',
    whatsapp: 'واتساب: 01116420526', email: 'البريد: info@era-tech.com',
    sentH: 'وصلتنا رسالتك', sentP: 'هنتواصل معاك قريبًا.',
    fName: 'الاسم', fContact: 'رقم الهاتف أو البريد', fType: 'الخدمة المطلوبة', fDetails: 'التفاصيل', send: 'إرسال الطلب',
    rights: '© 2026 ERA⁴TECH. جميع الحقوق محفوظة.', footTag: 'عصر جديد لشغلك التقني',
    types: ['موقع إلكتروني', 'متجر إلكتروني', 'تطبيق موبايل', 'تسويق رقمي', 'دعم فني وحلول IT', 'حاجة تانية'],
    services: [
      ['تصميم وتطوير المواقع', 'مواقع تعريفية وصفحات هبوط سريعة ومتجاوبة، بلوحة تحكم سهلة تعدّل منها بنفسك.'],
      ['تطبيقات الموبايل', 'تطبيقات iOS وAndroid من التصميم للنشر على المتاجر، مع لوحة إدارة.'],
      ['المتاجر الإلكترونية', 'متجر كامل بالدفع الإلكتروني والشحن وإدارة المنتجات والطلبات.'],
      ['التسويق الرقمي', 'إدارة السوشيال ميديا وصناعة المحتوى وخطط تسويق مبنية على أهدافك.'],
      ['الإعلانات الممولة', 'حملات على فيسبوك وإنستجرام وجوجل وتيك توك، بمتابعة وتقارير دورية.'],
      ['تحسين محركات البحث SEO', 'تجهيز تقني ومحتوى يساعدك تظهر في نتائج البحث للكلمات المهمة لك.'],
      ['الدعم الفني وحلول IT', 'شبكات، أجهزة، أنظمة، وصيانة دورية لشركتك، بعقود دعم شهرية.'],
      ['الاستضافة والسحابة', 'استضافة آمنة، بريد إلكتروني باسم شركتك، نسخ احتياطي وخدمات سحابية.']
    ],
    steps: [
      ['نفهم احتياجك', 'جلسة نتعرف فيها على نشاطك وأهدافك والمشكلة اللي محتاج تحلها.'],
      ['الخطة والتصميم', 'نجهز خطة واضحة وتصميم مبدئي ونعدّله معاك.'],
      ['التنفيذ والاختبار', 'ننفذ ونختبر كل حاجة قبل التسليم.'],
      ['التسليم والمتابعة', 'نسلّم وندرّب فريقك، ونفضل معاك بالدعم والمتابعة.']
    ],
    plans: [
      ['موقع إلكتروني', 'لحضور احترافي على الإنترنت.', ['عدد صفحات حسب احتياجك', 'تصميم متجاوب مع الموبايل', 'لوحة تحكم بالمحتوى', 'تهيئة SEO أساسية', 'دعم فني بعد التسليم']],
      ['تطبيق موبايل', 'لتجربة أقرب لعملائك.', ['تطبيق iOS وAndroid', 'تصميم واجهات مخصص', 'لوحة إدارة', 'النشر على المتاجر', 'دعم فني بعد التسليم']],
      ['التسويق الرقمي (شهريًا)', 'لنمو مستمر في المبيعات.', ['إدارة منصات السوشيال ميديا', 'خطة محتوى شهرية', 'إدارة الإعلانات الممولة', 'تقرير أداء شهري']]
    ],
    price: 'حسب حجم المشروع',
    faqs: [
      ['المشروع بياخد وقت قد إيه؟', 'من أسبوع لشهر حسب حجم المشروع. بنحدد معاك جدول زمني واضح قبل ما نبدأ.'],
      ['بتقدموا دعم IT للشركات؟', 'أيوه، بعقود شهرية تشمل الشبكات والأجهزة والأنظمة والصيانة الدورية، حسب حجم شركتك.'],
      ['هقدر أعدّل المحتوى بنفسي؟', 'أيوه، بنسلمك لوحة تحكم سهلة وبندربك عليها.'],
      ['ممكن آخد أكتر من خدمة مع بعض؟', 'طبعًا، وده الأفضل: موقع أو تطبيق مع التسويق بيدّيك نتيجة أسرع، وبنعمل لك عرض مجمّع.'],
      ['إيه طرق الدفع المتاحة؟', 'الدفع بالفيزا أو بالتحويل البنكي.']
    ]
  },
  en: {
    navServices: 'Services', navProcess: 'Process', navPricing: 'Pricing', navFaq: 'FAQ',
    switchTo: 'العربية', switchLabel: 'التبديل إلى العربية', quote: 'Get a quote',
    badge: '4 services: IT • Web • Mobile apps • Marketing',
    h1a: 'Your tech and marketing,', h1b: 'all under one roof.',
    lead: 'ERA⁴TECH brings four core services under one roof: IT solutions, websites, mobile apps and digital marketing. One team accountable for everything, start to finish, instead of juggling four vendors.',
    ctaStart: 'Start your project', ctaServices: 'See our services',
    servicesH: 'What we do', servicesP: 'From your company’s tech backbone to customers finding you and buying.',
    processH: 'How we work, in 4 steps', step: 'Step',
    pricingH: 'Packages', pricingP: 'Pricing depends on the size and needs of each project. Send us the details for a free quote.', choose: 'Get a quote',
    faqH: 'Frequently asked questions',
    contactH: 'Have a project or a tech problem?', contactP: 'Send us the details and we will reply with a quote and a plan within 24 hours.',
    whatsapp: 'WhatsApp: +20 111 642 0526', email: 'Email: info@era-tech.com',
    sentH: 'Message received', sentP: 'We will get back to you shortly.',
    fName: 'Name', fContact: 'Phone or email', fType: 'Service needed', fDetails: 'Details', send: 'Send request',
    rights: '© 2026 ERA⁴TECH. All rights reserved.', footTag: 'A new era for your business tech',
    types: ['Website', 'Online store', 'Mobile app', 'Digital marketing', 'IT support & solutions', 'Something else'],
    services: [
      ['Web design & development', 'Fast, responsive company sites and landing pages with an easy dashboard you control.'],
      ['Mobile apps', 'iOS and Android apps from design to store launch, with an admin panel.'],
      ['Online stores', 'A complete store with online payments, shipping and order management.'],
      ['Digital marketing', 'Social media management, content creation and plans built around your goals.'],
      ['Paid ads', 'Campaigns on Facebook, Instagram, Google and TikTok, with regular reporting.'],
      ['SEO', 'Technical setup and content that help you rank for the searches that matter.'],
      ['IT support & solutions', 'Networks, devices, systems and routine maintenance on monthly support contracts.'],
      ['Hosting & cloud', 'Secure hosting, business email on your domain, backups and cloud services.']
    ],
    steps: [
      ['Understand your needs', 'A session to learn your business, goals and the problem you need solved.'],
      ['Plan & design', 'We prepare a clear plan and a first design, then refine it with you.'],
      ['Build & test', 'We deliver the work and test everything before handover.'],
      ['Handover & follow‑up', 'We hand over, train your team, and stay on for support.']
    ],
    plans: [
      ['Website', 'For a professional online presence.', ['Pages tailored to your needs', 'Mobile‑responsive design', 'Content dashboard', 'Basic SEO setup', 'Post‑launch support']],
      ['Mobile app', 'For a closer customer experience.', ['iOS and Android app', 'Custom UI design', 'Admin panel', 'App store publishing', 'Post‑launch support']],
      ['Digital marketing (monthly)', 'For steady sales growth.', ['Social media platforms managed', 'Monthly content plan', 'Paid ads management', 'Monthly performance report']]
    ],
    price: 'Based on project scope',
    faqs: [
      ['How long does a project take?', 'From one week to a month, depending on the project. We agree a clear timeline with you before we start.'],
      ['Do you offer IT support for businesses?', 'Yes, on monthly contracts covering networks, devices, systems and maintenance, sized to your company.'],
      ['Can I edit the content myself?', 'Yes. You get an easy dashboard and we train you on it.'],
      ['Can I combine several services?', 'Of course, and it works best: a site or app plus marketing gets results faster, and we offer a bundled quote.'],
      ['What payment options do you offer?', 'You can pay by Visa card or bank transfer.']
    ]
  }
};
(function(){
  var lang = 'ar';
  try { lang = localStorage.getItem('era4tech-lang') || 'ar'; } catch (e) {}
  function el(tag, cls, text){ var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function render(){
    var t = COPY[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-t]').forEach(function(n){ n.textContent = t[n.getAttribute('data-t')]; });
    document.getElementById('langBtn').setAttribute('aria-label', t.switchLabel);

    var sl = document.getElementById('services-list'); sl.innerHTML = '';
    t.services.forEach(function(s, i){ var c = el('div','card'); c.appendChild(el('div','num','0'+(i+1))); c.appendChild(el('h3',null,s[0])); c.appendChild(el('p',null,s[1])); sl.appendChild(c); });

    var st = document.getElementById('steps-list'); st.innerHTML = '';
    t.steps.forEach(function(s, i){ var c = el('div','step'); c.appendChild(el('div','lbl',t.step+' '+(i+1))); c.appendChild(el('h3',null,s[0])); c.appendChild(el('p',null,s[1])); st.appendChild(c); });

    var pl = document.getElementById('plans-list'); if (pl) { pl.innerHTML = '';
    t.plans.forEach(function(p, i){
      var c = el('div','plan'+(i===1?' hot':''));
      c.appendChild(el('div','t',p[0])); c.appendChild(el('p','d',p[1]));
      var ul = el('ul'); p[2].forEach(function(f){ ul.appendChild(el('li',null,f)); }); c.appendChild(ul);
      var a = el('a','btn',t.choose); a.href = '#contact'; c.appendChild(a);
      pl.appendChild(c);
    }); }

    var fq = document.getElementById('faq-list'); fq.innerHTML = '';
    t.faqs.forEach(function(q){ var d = el('details'); d.appendChild(el('summary',null,q[0])); d.appendChild(el('p',null,q[1])); fq.appendChild(d); });

    var ty = document.getElementById('types'); ty.innerHTML = '';
    t.types.forEach(function(o){ ty.appendChild(el('option',null,o)); });
  }
  document.getElementById('langBtn').addEventListener('click', function(){
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('era4tech-lang', lang); } catch (e) {}
    render();
  });
  document.getElementById('leadForm').addEventListener('submit', function(e){
    e.preventDefault();
    var f = e.target, t = COPY[lang];
    var msg = t.fName + ': ' + f.name.value + '\n' + t.fContact + ': ' + f.contact.value + '\n' + t.fType + ': ' + f.type.value + '\n' + t.fDetails + ': ' + f.details.value;
    window.open('https://wa.me/201116420526?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    f.style.display = 'none';
    document.getElementById('done').style.display = 'flex';
  });
  render();
})();
