export type Locale = 'ar' | 'en'

export type Localized = Record<Locale, string>

export interface Service {
  slug: string
  title: Localized
  summary: Localized
  description: Localized
  deliverables: Localized[]
}

export interface Project {
  slug: string
  title: Localized
  summary: Localized
  description: Localized
  category: Localized
  image?: string
  imageAlt?: Localized
  website?: string
}

export interface Company {
  name: Localized
  location: Localized
  website: string
  email?: string
  phone?: string
  whatsapp?: string
}

const copy = (en: string, ar: string): Localized => ({ en, ar })

export const company: Company = {
  name: copy('Aden Web Design', 'عدن ويب ديزاين'),
  location: copy('Aden, Yemen', 'عدن، اليمن'),
  website: 'https://adenwebdesign.com/',
  email: 'info@adenwebdesign.com',
  phone: '+967 777 636 947',
  whatsapp: 'https://wa.link/cdbnq5',
}

export const navItems: { slug: string; label: Localized }[] = [
  { slug: 'about', label: copy('Studio', 'عن الوكالة') },
  { slug: 'services', label: copy('Services', 'الخدمات') },
  { slug: 'work', label: copy('Work', 'الأعمال') },
  { slug: 'process', label: copy('Process', 'آلية العمل') },
  { slug: 'contact', label: copy('Contact', 'تواصل معنا') },
]

export const services: Service[] = [
  {
    slug: 'web-development',
    title: copy('Web design & development', 'تصميم وتطوير المواقع'),
    summary: copy(
      'Distinct websites that help people find what they need and take the next step.',
      'مواقع بهوية واضحة، توصل المعلومة وتسهّل على الزائر اتخاذ الخطوة التالية.',
    ),
    description: copy(
      'We plan the site around the information your audience needs, then design and build it for the devices they use. The structure makes room for your content to grow and gives your team a clear way to manage it.',
      'نخطّط الموقع حول ما يبحث عنه جمهورك، ثم نصمّمه ونطوّره للأجهزة التي يستخدمها. ونبني هيكلًا يستوعب توسّع المحتوى ويسهّل على فريقك إدارته.',
    ),
    deliverables: [
      copy('Site architecture and page hierarchy', 'هيكل الموقع وترتيب الصفحات'),
      copy('Responsive design and development', 'تصميم وتطوير متجاوب'),
      copy('Content management and launch preparation', 'إدارة المحتوى والتحضير للإطلاق'),
    ],
  },
  {
    slug: 'ecommerce',
    title: copy('E-commerce development', 'تطوير المتاجر الإلكترونية'),
    summary: copy(
      'Online stores that make products easy to discover and orders easy to place.',
      'متاجر تسهّل تصفّح المنتجات والانتقال من الاختيار إلى الشراء.',
    ),
    description: copy(
      'We design the shopping journey from category and product pages through checkout. Early planning covers the catalog, order management, and the payment and delivery options available to your business.',
      'نصمّم رحلة الشراء من صفحات الأقسام والمنتجات حتى إتمام الطلب. ونحدّد في مرحلة التخطيط طريقة إدارة الكتالوج والطلبات، وخيارات الدفع والتوصيل المتاحة لنشاطك.',
    ),
    deliverables: [
      copy('Catalog and product presentation', 'تنظيم الكتالوج وعرض المنتجات'),
      copy('Shopping cart and checkout flow', 'سلة التسوّق وخطوات إتمام الطلب'),
      copy('Order management setup', 'إعداد إدارة الطلبات'),
    ],
  },
  {
    slug: 'digital-marketing',
    title: copy('Digital marketing', 'التسويق الرقمي'),
    summary: copy(
      'A practical plan for reaching the right audience through the right channels.',
      'خطة عملية للوصول إلى الجمهور المناسب عبر القنوات التي يستخدمها.',
    ),
    description: copy(
      'We clarify who you want to reach, what you want them to do, and which channels can support that goal. From there, we build a plan for messaging, content, and measurement so your next decisions have evidence behind them.',
      'نحدّد الجمهور الذي تريد الوصول إليه، والإجراء المطلوب منه، والقنوات القادرة على دعم الهدف. ومن هناك نضع خطة للرسائل والمحتوى وقياس الأداء، لتستند قراراتك التالية إلى بيانات واضحة.',
    ),
    deliverables: [
      copy('Audience and channel planning', 'تحديد الجمهور واختيار القنوات'),
      copy('Messaging and content priorities', 'تحديد الرسائل وأولويات المحتوى'),
      copy('Measurement plan', 'خطة قياس الأداء'),
    ],
  },
  {
    slug: 'advertising',
    title: copy('Advertising campaigns', 'إدارة الحملات الإعلانية'),
    summary: copy(
      'Paid campaigns built around a clear goal, audience, and budget.',
      'حملات مدفوعة تبدأ بهدف وجمهور وميزانية واضحة.',
    ),
    description: copy(
      'We plan campaigns across platforms such as Google, Facebook, and Snapchat according to where your audience is active. We coordinate the creative, targeting, and measurements so you can understand what the campaign delivers.',
      'نخطّط الحملات على منصات مثل Google وFacebook وSnapchat بحسب مكان حضور جمهورك. وننسّق المواد الإعلانية والاستهداف والقياس لتتمكّن من فهم نتائج الحملة.',
    ),
    deliverables: [
      copy('Platform and audience selection', 'اختيار المنصة والجمهور'),
      copy('Campaign structure and creative planning', 'هيكلة الحملة وتخطيط المواد الإعلانية'),
      copy('Campaign management and performance review', 'إدارة الحملة ومراجعة الأداء'),
    ],
  },
  {
    slug: 'social-media',
    title: copy('Social media management', 'إدارة منصات التواصل'),
    summary: copy(
      'A recognizable voice and a publishing rhythm your team can sustain.',
      'صوت واضح للعلامة وجدول نشر يمكن لفريقك الاستمرار عليه.',
    ),
    description: copy(
      'We turn your brand voice into a content plan for the platforms your audience uses. We align topics, formats, and publishing so each post has a purpose and the wider presence feels coherent.',
      'نحوّل صوت علامتك إلى خطة محتوى تناسب المنصات التي يستخدمها جمهورك. وننسّق الموضوعات والصيغ ومواعيد النشر ليؤدي كل منشور دورًا واضحًا، ويظل حضور العلامة متّسقًا.',
    ),
    deliverables: [
      copy('Content themes and editorial calendar', 'محاور المحتوى والتقويم التحريري'),
      copy('Social copy and creative direction', 'كتابة المنشورات وتوجيهها البصري'),
      copy('Publishing and account management', 'النشر وإدارة الحسابات'),
    ],
  },
  {
    slug: 'brand-identity',
    title: copy('Visual identity & graphic design', 'الهوية البصرية وتصميم الجرافيك'),
    summary: copy(
      'Visual systems that make a brand recognizable wherever people meet it.',
      'أنظمة بصرية تساعد الجمهور على التعرّف إلى علامتك أينما ظهرت.',
    ),
    description: copy(
      'We translate your positioning into a visual language your team can apply to daily work. The system brings together typography, color, layout, and graphic elements so the brand stays consistent across formats.',
      'نترجم تموضع علامتك إلى لغة بصرية يستطيع فريقك استخدامها يوميًا. ويجمع النظام الخطوط والألوان والتكوين والعناصر الجرافيكية ليحافظ على اتّساق العلامة عبر مختلف الوسائط.',
    ),
    deliverables: [
      copy('Visual identity system', 'نظام الهوية البصرية'),
      copy('Graphic assets and layouts', 'العناصر والتكوينات الجرافيكية'),
      copy('Brand application guidelines', 'دليل تطبيق الهوية'),
    ],
  },
  {
    slug: 'ui-ux',
    title: copy('UI/UX design', 'تصميم الواجهات وتجربة المستخدم'),
    summary: copy(
      'Interfaces shaped by the way people use your product.',
      'واجهات تُبنى حول الطريقة التي يستخدم بها الناس منتجك.',
    ),
    description: copy(
      'We map the tasks people need to complete, lay out the screens, and build prototypes to review the flow before development. A shared set of interface components keeps behavior and presentation consistent.',
      'نرسم المسارات التي يحتاجها المستخدم، ونرتّب الشاشات، ونبني نماذج تفاعلية لمراجعة التجربة قبل التطوير. وتحافظ مجموعة مشتركة من مكوّنات الواجهة على اتّساق الشكل والتفاعل.',
    ),
    deliverables: [
      copy('User flows and wireframes', 'مسارات المستخدم والمخططات الأولية'),
      copy('Screen designs and interactive prototypes', 'تصميم الشاشات والنماذج التفاعلية'),
      copy('Reusable interface components', 'مكوّنات واجهة قابلة لإعادة الاستخدام'),
    ],
  },
  {
    slug: 'creative-production',
    title: copy('Content, motion & video', 'إنتاج المحتوى والموشن والفيديو'),
    summary: copy(
      'Stories told through a combination of copy, graphics, motion, and video.',
      'قصص تُروى بالكلمة والتصميم والحركة والفيديو.',
    ),
    description: copy(
      'We develop concepts for promotional content and adapt them to the channels that will carry them. A project can span scripts, motion graphics, or video, depending on the message and the formats your audience encounters.',
      'نطوّر أفكار المحتوى الترويجي ونكيّفها مع القنوات التي ستعرضها. وقد يشمل المشروع كتابة النصوص أو الموشن جرافيك أو الفيديو بحسب الرسالة والصيغ التي يتابعها جمهورك.',
    ),
    deliverables: [
      copy('Creative concept and script', 'الفكرة الإبداعية والنص'),
      copy('Motion graphics and promotional video', 'الموشن جرافيك والفيديو الترويجي'),
      copy('Final files for planned channels', 'ملفات نهائية تناسب قنوات النشر'),
    ],
  },
  {
    slug: 'seo',
    title: copy('Search engine optimization', 'تحسين محركات البحث'),
    summary: copy(
      'Clearer content and stronger technical foundations for organic discovery.',
      'محتوى أوضح وأساس تقني يساعد الجمهور على العثور عليك عبر البحث.',
    ),
    description: copy(
      'We review how search engines reach and understand your pages, then prioritize changes to site structure, metadata, and content. We use what people search for to guide page topics and the language you use.',
      'نراجع كيف تصل محركات البحث إلى صفحاتك وكيف تفهمها، ثم نرتّب أولويات تحسين بنية الموقع والبيانات الوصفية والمحتوى. ونستفيد مما يبحث عنه جمهورك لتحديد موضوعات الصفحات ولغتها.',
    ),
    deliverables: [
      copy('Technical and on-page review', 'مراجعة تقنية ومراجعة عناصر الصفحات'),
      copy('Search intent and content priorities', 'دراسة ما يبحث عنه الجمهور وتحديد أولويات المحتوى'),
      copy('Metadata and internal linking recommendations', 'توصيات للبيانات الوصفية والربط الداخلي'),
    ],
  },
  {
    slug: 'hosting-support',
    title: copy('Hosting & technical support', 'الاستضافة والدعم الفني'),
    summary: copy(
      'Hosting, maintenance, and a way to get technical help after launch.',
      'استضافة وصيانة ومسار واضح للحصول على الدعم التقني بعد الإطلاق.',
    ),
    description: copy(
      'We help choose a hosting setup that suits the site and prepare it for launch. We can also agree a maintenance scope for updates and troubleshooting as the site evolves.',
      'نساعدك في اختيار استضافة تناسب الموقع وتجهيزها للإطلاق. ويمكننا الاتفاق على نطاق صيانة يشمل التحديثات ومعالجة المشكلات مع تطوّر الموقع.',
    ),
    deliverables: [
      copy('Hosting and deployment setup', 'إعداد الاستضافة والنشر'),
      copy('Website maintenance and updates', 'صيانة الموقع وتحديثه'),
      copy('Technical troubleshooting', 'تشخيص المشكلات التقنية ومعالجتها'),
    ],
  },
  {
    slug: 'custom-software',
    title: copy('Custom software & apps', 'البرمجيات والتطبيقات المخصّصة'),
    summary: copy(
      'Software built around the work your users need to get done.',
      'برمجيات تُبنى حول المهام التي يحتاج المستخدمون إلى إنجازها.',
    ),
    description: copy(
      'We start with the tasks your team or your customers need to complete, define the requirements, and build a solution around that workflow. The scope can include custom software or a mobile app.',
      'نبدأ بالمهام التي يحتاج فريقك أو عملاؤك إلى إنجازها، ثم نحدّد المتطلبات ونبني الحل حول سير العمل. ويمكن أن يشمل المشروع برمجيات مخصّصة أو تطبيقًا للهواتف.',
    ),
    deliverables: [
      copy('Workflow and requirements definition', 'تحديد سير العمل والمتطلبات'),
      copy('Software or app design and development', 'تصميم وتطوير البرمجيات أو التطبيقات'),
      copy('Testing and technical handover', 'الاختبار والتسليم التقني'),
    ],
  },
]

export const projects: Project[] = [
  {
    slug: 'al-nokhba-agate',
    title: copy('Al Nokhba Yemeni Agate Store', 'متجر النخبة للعقيق اليماني'),
    summary: copy(
      'An online store specializing in Yemeni agate.',
      'متجر إلكتروني متخصّص في العقيق اليماني.',
    ),
    description: copy(
      'Aden Web Design lists Al Nokhba in its portfolio. The store brings a specialized product category, Yemeni agate, into an online shopping format.',
      'أدرجت عدن ويب ديزاين متجر النخبة ضمن معرض أعمالها. ويقدّم المتجر فئة متخصّصة من المنتجات، هي العقيق اليماني، عبر تجربة تسوّق إلكترونية.',
    ),
    category: copy('E-commerce', 'متاجر إلكترونية'),
  },
  {
    slug: 'green-leaf-store',
    title: copy('Green Leaf Store', 'متجر ورقة خضراء'),
    summary: copy('An online storefront for Green Leaf.', 'واجهة تسوّق إلكترونية لمتجر ورقة خضراء.'),
    description: copy(
      'Aden Web Design lists Green Leaf Store among its e-commerce projects.',
      'أدرجت عدن ويب ديزاين متجر ورقة خضراء ضمن أعمالها في مجال المتاجر الإلكترونية.',
    ),
    category: copy('E-commerce', 'متاجر إلكترونية'),
  },
  {
    slug: 'masaken-taiba',
    title: copy('Masaken Taiba', 'مساكن طيبة'),
    summary: copy('A website for Hajj and Umrah services.', 'موقع لخدمات الحج والعمرة.'),
    description: copy(
      'Aden Web Design lists Masaken Taiba Hajj and Umrah Services in its portfolio. The project presents the services under the Masaken Taiba name through a dedicated website.',
      'أدرجت عدن ويب ديزاين مساكن طيبة لخدمات الحج والعمرة ضمن معرض أعمالها. ويعرض المشروع خدمات مساكن طيبة عبر موقع إلكتروني مخصّص.',
    ),
    category: copy('Websites', 'مواقع إلكترونية'),
  },
  {
    slug: 'kuwait-classifieds',
    title: copy('Kuwait Classifieds', 'إعلانات الكويت'),
    summary: copy('An online classifieds project for Kuwait.', 'مشروع إعلانات مبوّبة إلكتروني للكويت.'),
    description: copy(
      'Aden Web Design lists Kuwait Classifieds in its portfolio as an online project centered on classified listings in Kuwait.',
      'أدرجت عدن ويب ديزاين إعلانات الكويت ضمن معرض أعمالها، وهو مشروع إلكتروني يدور حول الإعلانات المبوّبة في الكويت.',
    ),
    category: copy('Websites', 'مواقع إلكترونية'),
  },
]

export const steps: { title: Localized; description: Localized }[] = [
  {
    title: copy('Discovery', 'الاكتشاف'),
    description: copy(
      'We listen to your team, review what you already have, and define the problem, audience, and project constraints together.',
      'نستمع إلى فريقك، ونراجع ما لديك، ونحدّد معًا المشكلة والجمهور وقيود المشروع.',
    ),
  },
  {
    title: copy('Strategy', 'الاستراتيجية'),
    description: copy(
      'We agree on the direction, work priorities, and how to measure progress.',
      'نتفق على الاتجاه وأولويات العمل وكيفية قياس التقدّم.',
    ),
  },
  {
    title: copy('Design', 'التصميم'),
    description: copy(
      'We explore the visual direction, design the main journeys, and review the proposed experience with you.',
      'نستكشف الاتجاه البصري، ونصمّم المسارات الأساسية، ونراجع معك التجربة المقترحة.',
    ),
  },
  {
    title: copy('Development', 'التطوير'),
    description: copy(
      'We build the agreed experience, connect the content, and build in accessibility and performance.',
      'نطوّر التجربة المتفق عليها، وندمج المحتوى، ونراعي سهولة الوصول والأداء أثناء البناء.',
    ),
  },
  {
    title: copy('Testing', 'الاختبار'),
    description: copy(
      'We review the experience on different devices and test the main journeys, language layouts, and interactions.',
      'نراجع التجربة على أجهزة مختلفة، ونختبر المسارات الأساسية وتخطيطات اللغات والتفاعلات.',
    ),
  },
  {
    title: copy('Launch & follow-up', 'الإطلاق والمتابعة'),
    description: copy(
      'We prepare the launch, hand over the project, and agree how to handle support and future updates.',
      'نجهّز الإطلاق، ونسلّم المشروع، ونتفق على آلية الدعم والتحديثات المستقبلية.',
    ),
  },
]
