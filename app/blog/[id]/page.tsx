'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Calendar, User } from 'lucide-react'

export default function BlogArticle({ params }: { params: { id: string } }) {
  const articles: Record<string, any> = {
    '1': {
      title: 'نصائح لكتابة مقالة تعريفية قوية',
      author: 'فاطمة علي',
      date: '2024-05-15',
      category: 'نصائح',
      content: `
        <h2>مقدمة</h2>
        <p>المقالة التعريفية (Personal Statement) هي فرصتك الذهبية لإخبار لجنة القبول من أنت حقًا. إنها ليست مجرد سيرة ذاتية، بل قصتك الشخصية التي تعكس قيمك وطموحاتك.</p>
        
        <h2>نصيحة 1: كن صادقًا</h2>
        <p>لا تحاول أن تكون شخصًا آخر. اكتب عن تجاربك الحقيقية والقرارات التي حددت مسارك. الصدق يبرز دائمًا.</p>
        
        <h2>نصيحة 2: روي قصة</h2>
        <p>بدلاً من سرد الحقائق، حاول سرد قصة مثيرة. ابدأ بلحظة غيرت حياتك وشرح كيف أثرت عليك.</p>
        
        <h2>نصيحة 3: اركز على التأثير</h2>
        <p>اكتب عن كيفية تأثيرك على الآخرين والمجتمع. اعرض قيمتك وما يمكنك تقديمه للجامعة.</p>
        
        <h2>نصيحة 4: تجنب الكليشيهات</h2>
        <p>تجنب الجمل المكررة والنصوص العامة. كن محددًا وشخصيًا في كتابتك.</p>
        
        <h2>نصيحة 5: اطلب التعليقات</h2>
        <p>اطلب من معلميك أو أشخاص موثوقين أن يقرأوا مقالتك ويعطوك تعليقات بناءة.</p>
      `,
    },
    '2': {
      title: 'الفرق بين الجامعات الحكومية والخاصة',
      author: 'أحمد محمد',
      date: '2024-05-10',
      category: 'معلومات',
      content: `
        <h2>المقدمة</h2>
        <p>اختيار الجامعة من أهم القرارات في حياة الطالب. تعرف على الفروقات الرئيسية بين الجامعات الحكومية والخاصة.</p>
        
        <h2>الرسوم الدراسية</h2>
        <p>الجامعات الحكومية تتمتع برسوم دراسية منخفضة جدًا مقارنة بالخاصة، مما يجعلها خيارًا اقتصاديًا للعديد من الأسر.</p>
        
        <h2>البيئة الأكاديمية</h2>
        <p>الجامعات الحكومية تضم أعدادًا كبيرة من الطلاب، بينما الخاصة توفر بيئة أكثر تفاعلية مع نسب طالب لمعلم أقل.</p>
        
        <h2>المناهج والتخصصات</h2>
        <p>الجامعات الخاصة قد توفر تخصصات متطورة وحديثة، بينما الحكومية توفر البرامج التقليدية والمعروفة.</p>
        
        <h2>التسهيلات والخدمات</h2>
        <p>الجامعات الخاصة عادة ما توفر مرافق حديثة وخدمات متقدمة مقارنة بنظيراتها الحكومية.</p>
      `,
    },
  }

  const article = articles[params.id] || articles['1']

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Link href="/blog" className="inline-flex items-center gap-2 text-primary hover:underline text-sm">
              <ArrowRight size={16} />
              العودة للمدونة
            </Link>
            <h1 className="text-4xl font-bold text-foreground">{article.title}</h1>
            <div className="flex items-center gap-6 text-muted-foreground">
              <span className="flex items-center gap-2">
                <User size={16} />
                {article.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {new Date(article.date).toLocaleDateString('ar-EG')}
              </span>
              <span className="bg-secondary/10 text-secondary px-3 py-1 rounded text-sm">
                {article.category}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.article
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="prose prose-lg max-w-none text-foreground"
            dangerouslySetInnerHTML={{
              __html: article.content.replace(/<h2>/g, '<h2 class="text-2xl font-bold text-foreground mt-8 mb-4">').replace(/<p>/g, '<p class="text-foreground leading-relaxed mb-4">').replace(/<\/p>/g, '</p>')
            }}
          />
        </div>
      </section>

      <Footer />
    </main>
  )
}
