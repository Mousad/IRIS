'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Users, Zap, Award, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
    <section className="relative py-24 flex items-center justify-center text-center">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('https://unitededucation.com/_next/image?url=%2Fimg%2F%D9%85%D9%86%20%D9%86%D8%AD%D9%86-10.webp&w=3840&q=75')" // 👈 حط صورة عن الموقع/الطلاب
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
        عن iris.edu
      </h1>

      <p className="text-lg text-white/80 max-w-2xl mx-auto">
        رسالتنا توجيه الطلاب نحو أحلامهم الأكاديمية
      </p>
    </motion.div>
  </div>

</section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">رسالتنا</h2>
              <p className="text-foreground leading-relaxed mb-4">
                iris.edu تسعى لتوفير منصة شاملة وموثوقة تساعد طلاب السودان على تحقيق أحلامهم الأكاديمية في الجامعات المصرية المرموقة.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                نؤمن بأن كل طالب يستحق فرصة متساوية للوصول إلى التعليم العالي بجودة عالية، والمساعدة في كل خطوة من خطوات هذه الرحلة.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">رؤيتنا</h2>
              <p className="text-foreground leading-relaxed mb-4">
                أن نصبح الجسر الأول والأموثق بين الطلاب السودانيين والجامعات المصرية، مما يسهل عملية التقديم والقبول.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                نسعى لتكوين مجتمع من الطلاب الناجحين الذين يساهمون في بناء مستقبل مزدهر لدولهم.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">قيمنا</h2>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: 'الالتزام', desc: 'التزام حقيقي لنجاح كل طالب' },
              { icon: Zap, title: 'الكفاءة', desc: 'خدمة سريعة وفعالة وموثوقة' },
              { icon: Users, title: 'التعاون', desc: 'العمل معًا لتحقيق أهداف مشتركة' },
              { icon: Award, title: 'التميز', desc: 'السعي المستمر للجودة العالية' },
            ].map((value, i) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-6 border border-border text-center">
                    <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.desc}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">فريقنا</h2>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">

  {[
    {
      name: 'أحمد علي',
      role: 'مؤسس ورئيس التنفيذي',
      bio: 'خبرة 10 سنوات في التعليم العالي',
      image: 'https://i.pinimg.com/736x/c3/dc/62/c3dc620e3ea399d3af894185a477af8e.jpg',
      featured: true,
    },
    {
      name: 'فاطمة محمد',
      role: ' الخدمات الطلابية',
      bio: 'مختصة بمساعدة الطلاب والاستشارات',
      image: 'https://i.pinimg.com/736x/2b/b6/d7/2bb6d7fb326ac86636441856b2812f45.jpg',
    },
    {
      name: 'محمود حسن',
      role: 'مدير العمليات',
      bio: 'متخصص في تحسين الخدمات',
      image: 'https://i.pinimg.com/736x/7f/4a/c7/7f4ac77f8008a3b083a56de4a2464b52.jpg',
    },
  ].map((member, i) => (
    <motion.div
      key={i}
      className={member.featured ? "col-span-2 md:col-span-2 lg:col-span-1" : ""}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
    >
      <Card className="p-6 border border-border text-center">

        <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden border border-border">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        </div>

        <h3 className="font-bold text-foreground">{member.name}</h3>
        <p className="text-sm text-primary font-semibold">{member.role}</p>
        <p className="text-sm text-muted-foreground mt-2">{member.bio}</p>

      </Card>
    </motion.div>
  ))}
</div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
