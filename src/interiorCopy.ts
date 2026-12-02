import type { Localized } from './content';

const t = (en: string, ar: string): Localized => ({ en, ar });

export const interiorCopy = {
  about: {
    label: t('About AWD', 'عن عدن ويب ديزاين'),
    heading: t('Digital work with a clear purpose.', 'أعمال رقمية تنطلق من هدف واضح.'),
    summary: t(
      'Aden Web Design is a digital agency based in Aden, Yemen. We design and build websites, brands, and campaigns around the way people actually use them.',
      'عدن ويب ديزاين وكالة رقمية مقرها عدن، اليمن. نصمم المواقع والهويات والحملات وننفذها انطلاقًا من الطريقة التي يستخدمها بها الناس فعليًا.',
    ),
    principleHeading: t('The idea behind our work', 'الفكرة وراء عملنا'),
    principles: [
      {
        title: t('Our vision', 'رؤيتنا'),
        body: t(
          'Make thoughtful digital design part of how businesses in Aden and beyond communicate, serve customers, and grow.',
          'أن يصبح التصميم الرقمي المدروس جزءًا من طريقة تواصل الشركات في عدن وخارجها مع عملائها، وتقديم خدماتها، وتطوير أعمالها.',
        ),
      },
      {
        title: t('Our mission', 'رسالتنا'),
        body: t(
          'Bring strategy, design, and development together to solve a defined business problem and make the next step easier for the people using the result.',
          'نجمع بين الاستراتيجية والتصميم والتطوير لمعالجة تحدٍ واضح في عملك، وتسهيل الخطوة التالية لمن يستخدم الحل الرقمي.',
        ),
      },
      {
        title: t('How we think', 'فلسفتنا في العمل'),
        body: t(
          'We begin with the audience and the work they need to get done. That focus guides the decisions that follow, from the first sketch to the published experience.',
          'نبدأ بفهم الجمهور وما يسعى إلى إنجازه. ومن هذا الفهم تنطلق قراراتنا، من الرسم الأول إلى التجربة المنشورة.',
        ),
      },
    ],
  },
  services: {
    label: t('Services', 'الخدمات'),
    heading: t('From first impression to everyday use.', 'من الانطباع الأول إلى الاستخدام اليومي.'),
    summary: t(
      'Bring us the part of your digital presence that needs work. We can define the scope with you and build around the people it needs to reach.',
      'أخبرنا بما يحتاج إلى تطوير في حضورك الرقمي. نحدّد معك نطاق العمل ونبنيه بما يتناسب مع الجمهور الذي تريد الوصول إليه.',
    ),
    browse: t('Explore service', 'استكشف الخدمة'),
    back: t('All services', 'جميع الخدمات'),
    deliverables: t('What we can work on', 'ما يمكن أن نعمل عليه'),
  },
  work: {
    label: t('Selected work', 'أعمال مختارة'),
    heading: t('The work in context.', 'الأعمال في سياقها.'),
    summary: t(
      'Explore projects featured by Aden Web Design, grouped by the type of work involved.',
      'تصفّح المشاريع التي عرضتها عدن ويب ديزاين، مصنّفة حسب مجال العمل.',
    ),
    all: t('All projects', 'جميع المشاريع'),
    filter: t('Filter projects', 'تصفية المشاريع'),
    open: t('View project', 'عرض المشروع'),
    back: t('Back to work', 'العودة إلى الأعمال'),
    detail: t('Project overview', 'نبذة عن المشروع'),
    visit: t('Visit project website', 'زيارة موقع المشروع'),
    empty: t('Project details will be added as they become available.', 'سنضيف تفاصيل المشاريع عند توفرها.'),
  },
  process: {
    label: t('Our process', 'آلية العمل'),
    heading: t('A clear path from idea to launch.', 'مسار واضح من الفكرة إلى الإطلاق.'),
    summary: t(
      'Each stage answers a different question. Explore the sequence to see how a brief becomes work people can use.',
      'تجيب كل مرحلة عن سؤال مختلف. استعرض المراحل لتتعرف إلى الطريقة التي يتحول بها موجز المشروع إلى تجربة يستخدمها الناس.',
    ),
    stage: t('Project stage', 'مرحلة المشروع'),
  },
  contact: {
    label: t('Contact', 'تواصل معنا'),
    heading: t('Tell us what you’re working on.', 'أخبرنا بما تعمل عليه.'),
    summary: t(
      'Get in touch with Aden Web Design in Aden, Yemen. If you already have a scope in mind, the project brief helps us start with the right details.',
      'تواصل مع عدن ويب ديزاين في عدن، اليمن. وإذا كانت لديك صورة أولية للمشروع، يساعدك نموذج الطلب على مشاركة التفاصيل التي نحتاج إليها للبدء.',
    ),
    channels: t('Contact details', 'بيانات التواصل'),
    email: t('Email', 'البريد الإلكتروني'),
    phone: t('Phone', 'الهاتف'),
    whatsapp: t('WhatsApp', 'واتساب'),
    location: t('Location', 'الموقع'),
    chat: t('Open WhatsApp', 'افتح واتساب'),
    quote: t('Fill in your project brief', 'املأ موجز مشروعك'),
  },
  missing: {
    label: t('Page unavailable', 'الصفحة غير متاحة'),
    heading: t('We couldn’t find that page.', 'لم نعثر على هذه الصفحة.'),
    summary: t('You can return to the homepage or explore our services.', 'يمكنك العودة إلى الصفحة الرئيسية أو تصفّح خدماتنا.'),
    home: t('Back to home', 'العودة إلى الرئيسية'),
  },
  cta: {
    heading: t('What would you like to build?', 'ماذا تريد أن تبني؟'),
    body: t(
      'Tell us what you have in mind and where you’d like the project to take you.',
      'شاركنا ما تفكر فيه وما تود أن يحققه مشروعك.',
    ),
    action: t('Start a project', 'ابدأ مشروعك'),
  },
};
