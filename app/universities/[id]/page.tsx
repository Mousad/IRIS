'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Users, Award, BookOpen } from 'lucide-react'

export default function UniversityDetail({ params }: { params: { id: string } }) {
  const universityDetails: Record<string, any> = {
    '1': {
      name: 'جامعة القاهرة',
      city: 'القاهرة',
      ranking: '1',
      founded: 1908,
      website: 'cu.edu.eg',
      description: 'تأسست جامعة القاهرة عام 1908 وهي تعتبر من أقدم وأعرق الجامعات المصرية والعربية.',
      programs: ['الطب', 'الهندسة', 'العلوم', 'الآداب', 'الحقوق', 'التربية', 'الإقتصاد والعلوم السياسية', 'الصيدلة', 'طب الأسنان', 'الفنون الجميلة'],
      acceptance: '12%',
      students: '120,000+',
      requirements: [
        'درجة في الثانوية العامة',
        'نتائج اختبار القدرات العامة (SAT/ACT أو ما يعادله)',
        'شهادات طبية',
        'توصيات من المعلمين',
        'مقابلة شخصية',
      ],
      timeline: [
        { month: 'سبتمبر - نوفمبر', event: 'فترة التقديم' },
        { month: 'ديسمبر - يناير', event: 'اختبارات القبول' },
        { month: 'فبراير - مارس', event: 'الإعلان عن النتائج' },
        { month: 'مارس - أبريل', event: 'فترة التسجيل' },
      ],
    },
    '2': {
      name: 'جامعة عين شمس',
      city: 'القاهرة',
      ranking: '2',
      founded: 1950,
      website: 'asu.edu.eg',
      description: 'جامعة عين شمس من الجامعات الرائدة في مصر والعالم العربي، تتمتع بسمعة أكاديمية متميزة.',
      programs: ['الطب', 'الهندسة', 'الآداب', 'العلوم', 'التربية', 'التجارة', 'الصيدلة', 'طب الأسنان'],
      acceptance: '15%',
      students: '100,000+',
      requirements: [
        'درجة عالية في الثانوية العامة',
        'اختبار اللغة الإنجليزية',
        'شهادة طبية',
        'توصيات أكاديمية',
      ],
      timeline: [
        { month: 'أغسطس - أكتوبر', event: 'فترة التقديم' },
        { month: 'نوفمبر - ديسمبر', event: 'الاختبارات والمقابلات' },
        { month: 'يناير - فبراير', event: 'الإعلان عن النتائج' },
        { month: 'فبراير - مارس', event: 'التسجيل والقيد' },
      ],
    },
  }

  const university = universityDetails[params.id] || universityDetails['1']

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Header Section */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <Link href="/universities" className="inline-flex items-center gap-2 text-primary hover:underline">
              <ArrowRight size={16} />
              العودة للجامعات
            </Link>
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">{university.name}</h1>
              <p className="text-lg text-muted-foreground">{university.city} • منذ {university.founded}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="py-12 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'الترتيب', value: `#${university.ranking}`, icon: Award },
              { label: 'الطلاب', value: university.students, icon: Users },
              { label: 'البرامج', value: `${university.programs.length}+`, icon: BookOpen },
              { label: 'معدل القبول', value: university.acceptance, icon: MapPin },
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <Icon className="w-6 h-6 text-primary mb-2" />
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* About */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">نبذة عن الجامعة</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{university.description}</p>
          </motion.div>

          {/* Programs */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">البرامج والكليات</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {university.programs.map((program: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="p-4 border border-border hover:shadow-md transition-shadow">
                    <p className="text-center font-semibold text-foreground text-sm">{program}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Requirements */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">متطلبات القبول</h2>
            <div className="space-y-3">
              {university.requirements.map((req: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 bg-card p-4 rounded-lg border border-border"
                >
                  <div className="bg-secondary text-secondary-foreground rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    ✓
                  </div>
                  <p className="text-foreground">{req}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">جدول التقديم</h2>
            <div className="space-y-4">
              {university.timeline.map((item: any, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 pb-4 border-b border-border last:border-b-0"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-24 rounded-lg bg-primary/10">
                      <p className="font-semibold text-primary text-sm">{item.month}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <p className="text-foreground">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl font-bold">هل أنت مهتم؟</h2>
          <p className="text-lg text-primary-foreground/90">ابدأ عملية التقديم إلى {university.name} الآن</p>
          <Link href="/apply">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-primary font-semibold">
              ابدأ التقديم
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
