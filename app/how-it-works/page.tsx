'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { CheckCircle, Clock, FileCheck, Send } from 'lucide-react'

export default function HowItWorksPage() {
  const steps = [
    {
      title: 'إنشاء الحساب',
      description: 'اقضِ أقل من دقيقة لإنشاء حسابك والبدء مع iris.edu',
      icon: CheckCircle,
      details: [
        'أدخل بريدك الإلكتروني',
        'اختر كلمة مرور آمنة',
        'تحقق من بريدك الإلكتروني',
      ],
    },
    {
      title: 'ملء البيانات الشخصية',
      description: 'أخبرنا عن نفسك وخلفيتك التعليمية بالتفصيل',
      icon: FileCheck,
      details: [
        'معلوماتك الشخصية',
        'بيانات المدرسة والمعدلات',
        'اختيار التخصص والجامعات',
      ],
    },
    {
      title: 'رفع المستندات',
      description: 'أرفق شهادتك وجواز سفرك وصورتك بسهولة',
      icon: Clock,
      details: [
        'شهادة الثانوية العامة',
        'صورة جواز السفر/الهوية',
        'صورة شخصية حديثة',
      ],
    },
    {
      title: 'التقديم والمتابعة',
      description: 'اكمل التقديم واتابع حالة طلبك من لوحة التحكم',
      icon: Send,
      details: [
        'اختر الجامعات',
        'راجع بيانات طلبك',
        'اضغط الإرسال وتابع',
      ],
    },
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
     <section className="relative py-24 flex items-center justify-center text-center">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('https://unitededucation.com/_next/image?url=img%2F%D8%AC%D8%A7%D9%85%D8%B9%D8%A7%D8%AA%D9%86%D8%A7-07~1.webp&w=3840&q=75')" // 👈 صورة خطوات / طلاب / نجاح
    }}
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60" />

  {/* Content */}
  <div className="relative z-10 max-w-5xl px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h1 className="text-4xl sm:text-5xl font-bold text-white">
        كيفية التقديم
      </h1>

      <p className="text-lg text-white/80 max-w-2xl mx-auto">
        4 خطوات بسيطة تقودك إلى حلمك الأكاديمي
      </p>
    </motion.div>
  </div>

</section>

      {/* Steps */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 border border-border h-full hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground">الخطوة {index + 1}</h3>
                        <p className="text-sm text-muted-foreground">{step.title}</p>
                      </div>
                    </div>
                    <p className="text-foreground mb-4">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                          <span className="text-secondary">✓</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">جدول الفترات الزمنية</h2>
          <div className="space-y-6">
            {[
              { month: 'أغسطس - سبتمبر', title: 'فتح باب التقديم', desc: 'تبدأ فترة استقبال الطلبات' },
              { month: 'أكتوبر - نوفمبر', title: 'مراجعة الطلبات', desc: 'مراجعة وفحص الملفات المقدمة' },
              { month: 'ديسمبر - يناير', title: 'الاختبارات والمقابلات', desc: 'إجراء الاختبارات الموحدة والمقابلات' },
              { month: 'فبراير - مارس', title: 'الإعلان عن النتائج', desc: 'الإعلان عن نتائج القبول' },
              { month: 'مارس - أبريل', title: 'التسجيل', desc: 'فترة التسجيل وتأكيد الالتحاق' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-4 h-4 bg-secondary rounded-full mt-1.5" />
                  {i < 4 && <div className="w-0.5 h-16 bg-border mt-2" />}
                </div>
                <div className="pb-8">
                  <p className="font-semibold text-secondary text-sm">{item.month}</p>
                  <h4 className="font-bold text-foreground mt-1">{item.title}</h4>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
