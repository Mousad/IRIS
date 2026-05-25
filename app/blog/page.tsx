'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, Calendar, User, ArrowLeft } from 'lucide-react'
import { useState } from 'react'

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const articles = [
    {
      id: 1,
      title: 'نصائح لكتابة مقالة تعريفية قوية',
      excerpt: 'تعلم كيفية كتابة مقالة تعريفية تثير انتباه لجان القبول...',
      category: 'نصائح',
      author: 'فاطمة علي',
      date: '2024-05-15',
      image: 'bg-gradient-to-br from-primary/10 to-secondary/10',
    },
    {
      id: 2,
      title: 'الفرق بين الجامعات الحكومية والخاصة',
      excerpt: 'مقارنة شاملة بين الجامعات الحكومية والخاصة في مصر...',
      category: 'معلومات',
      author: 'أحمد محمد',
      date: '2024-05-10',
      image: 'bg-gradient-to-br from-secondary/10 to-accent/10',
    },
    {
      id: 3,
      title: 'كيفية تحضير نفسك للاختبارات الموحدة',
      excerpt: 'استراتيجيات فعالة للتحضير للاختبارات والقبول...',
      category: 'نصائح',
      author: 'محمود حسن',
      date: '2024-05-05',
      image: 'bg-gradient-to-br from-accent/10 to-primary/10',
    },
    {
      id: 4,
      title: 'رحلة الطالب بعد القبول',
      excerpt: 'ماذا ينتظرك بعد قبولك في الجامعة الخاصة بك؟',
      category: 'قصص النجاح',
      author: 'سارة أحمد',
      date: '2024-04-28',
      image: 'bg-gradient-to-br from-primary/10 to-accent/10',
    },
    {
      id: 5,
      title: 'أهم التخصصات المطلوبة',
      excerpt: 'التخصصات الأكثر طلبًا في سوق العمل المصري...',
      category: 'معلومات',
      author: 'علي محمود',
      date: '2024-04-20',
      image: 'bg-gradient-to-br from-secondary/10 to-primary/10',
    },
    {
      id: 6,
      title: 'قصة نجاح: من الحلم إلى الواقع',
      excerpt: 'تجربة طالبة سودانية حققت حلمها في الجامعة...',
      category: 'قصص النجاح',
      author: 'ليلى إبراهيم',
      date: '2024-04-15',
      image: 'bg-gradient-to-br from-accent/10 to-secondary/10',
    },
  ]

  const filteredArticles = articles.filter(article =>
    article.title.includes(searchTerm) || article.excerpt.includes(searchTerm)
  )

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
     <section className="relative py-24 flex items-center justify-center text-center">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('https://unitededucation.com/_next/image?url=%2Fimg%2F%25D9%2585%25D8%25AF%25D9%2588%25D9%2586%25D8%25A7%25D8%25AA%25D9%2586%25D8%25A7-01.webp&w=3840&q=75')" // 👈 صورة مدونة / كتب / طلاب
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
        المدونة والموارد
      </h1>

      <p className="text-lg text-white/80 max-w-2xl mx-auto">
        نصائح، معلومات، وقصص نجاح من طلاب ومختصين
      </p>
    </motion.div>
  </div>

</section>

      {/* Search */}
      <section className="py-12 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <Search className="absolute right-4 top-3 text-muted-foreground" size={20} />
            <Input
              placeholder="ابحث عن مقالة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-4 pr-12 h-12"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow border border-border">
                  <div className={`${article.image} h-40`} />
                  <div className="p-6 space-y-4 flex flex-col h-full">
                    <div className="flex items-center gap-2">
                      <span className="bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-foreground leading-tight flex-1">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{article.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-border pt-4">
                      <span className="flex items-center gap-1">
                        <User size={14} />
                        {article.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(article.date).toLocaleDateString('ar-EG')}
                      </span>
                    </div>
                    <Link href={`/blog/${article.id}`}>
                      <Button variant="outline" className="w-full text-sm mt-auto">
                        اقرأ المزيد <ArrowLeft className="w-4 h-4 mr-2" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">لم يتم العثور على مقالات.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
