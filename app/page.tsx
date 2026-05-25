'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { MessageCircle } from "lucide-react";
import { Star, Users, Award, Zap, ArrowLeft } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Home() {
 const universities = [
  {
    id: 1,
    name: 'جامعة القاهرة',
    city: 'القاهرة',
    programs: 15,
    acceptance: '12%',
    ranking: '1',
    image: 'https://i.pinimg.com/736x/99/1a/de/991adef282ac745187bedbf93d71492d.jpg',
  },
  {
    id: 2,
    name: 'جامعة عين شمس',
    city: 'القاهرة',
    programs: 18,
    acceptance: '15%',
    ranking: '2',
    image: 'https://i.pinimg.com/736x/4f/70/4f/4f704fe380b9553009c855b7b8b9b489.jpg',
  },
  {
    id: 3,
    name: 'جامعة الإسكندرية',
    city: 'الإسكندرية',
    programs: 12,
    acceptance: '18%',
    ranking: '3',
    image: 'https://i.pinimg.com/736x/b7/f9/bb/b7f9bb0d3d6ea0d70efea6df7c83c63e.jpg',
  },
  {
    id: 4,
    name: 'جامعة المنصورة',
    city: 'الدقهلية',
    programs: 10,
    acceptance: '20%',
    ranking: '4',
    image: 'https://i.pinimg.com/736x/bc/02/cf/bc02cf6ec1bbe2debab39443351de781.jpg',
  },
  {
    id: 5,
    name: 'جامعة أسيوط',
    city: 'أسيوط',
    programs: 9,
    acceptance: '22%',
    ranking: '5',
    image: 'https://i.pinimg.com/736x/05/f7/bd/05f7bd6c999dca7a582918bbcb238342.jpg',
  },
  {
    id: 6,
    name: 'جامعة الأزهر',
    city: 'القاهرة',
    programs: 8,
    acceptance: '25%',
    ranking: '6',
    image: 'https://1010eg.com/wp-content/uploads/2025/09/154890-%D9%88%D8%B2%D9%8A%D8%B1-%D8%A7%D9%84%D8%A3%D9%88%D9%82%D8%A7%D9%81-%D9%88%D8%B1%D8%A6%D9%8A%D8%B3-%D8%AC%D8%A7%D9%85%D8%B9%D8%A9-%D8%A7%D9%84%D8%A3%D8%B2%D9%87%D8%B1-%D9%8A%D9%81%D8%AA%D8%AA%D8%AD%D8%A7%D9%86-%D9%85%D8%B3%D8%AC%D8%AF-%D9%83%D9%84%D9%8A%D8%A9-%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9.jpg',
  },
]

  

 const testimonials = [
  {
    id: 1,
    name: 'أحمد محمد',
    university: 'جامعة القاهرة',
    text: 'كانت iris.edu الخيار الأفضل. ساعدتني على فهم كل خطوة من خطوات التقديم بسهولة.',
    rating: 5,
    image: 'https://i.pinimg.com/736x/8e/72/cc/8e72ccddf7f836088b4d432efbd320d9.jpg',
  },
  {
    id: 2,
    name: 'فاطمة علي',
    university: 'جامعة عين شمس',
    text: 'الدعم الذي تقدمه المنصة استثنائي. لم تكن لدي أي مخاوف خلال عملية التقديم.',
    rating: 5,
    image: 'https://i.pinimg.com/736x/bc/5d/5b/bc5d5bb45b22f4855e193f2ea36c167b.jpg',
  },
  {
    id: 3,
    name: 'محمود سعيد',
    university: 'جامعة الإسكندرية',
    text: 'أفضل منصة اكتشفتها لتطبيقات الجامعات المصرية. سهلة الاستخدام وموثوقة.',
    rating: 5,
    image: 'https://i.pinimg.com/736x/f8/cc/9c/f8cc9c55847905ecd725f3858ab52dad.jpg',
  },
]

  const stats = [
    { label: 'طالب مقبول', value: '2,500+', icon: Users },
    { label: 'جامعة شريكة', value: '45', icon: Award },
    { label: 'معدل النجاح', value: '94%', icon: Star },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
  
  {/* Background Image */}
  <div className="absolute inset-0">
    <img
      src="https://i.pinimg.com/736x/5b/23/5e/5b235e933e71c7002122b1265eeb2598.jpg"
      alt="Egyptian University"
      className="w-full h-full object-cover"
    />
    
    {/* Overlay */}
    <div className="absolute inset-0 bg-black/60" />
  </div>

  {/* Content */}
  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center space-y-6"
    >
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
        حقق حلمك الأكاديمي في
        <span className="text-yellow-400"> الجامعات المصرية</span>
      </h1>

      <p className="text-lg text-gray-200 max-w-2xl mx-auto">
        iris.edu توجهك خطوة بخطوة للالتحاق بأفضل الجامعات المصرية.
        منصة شاملة موثوقة تقدم كل ما تحتاجه.
      </p>

      <div className="flex flex-row gap-4 justify-center pt-6">
  <Link href="/apply" className="flex-1 sm:flex-none">
    <Button
      size="lg"
      className="w-full bg-yellow-500 hover:bg-yellow-600 text-black text-base"
    >
       التقديم الآن
    </Button>
  </Link>

  <Link href="/universities" className="flex-1 sm:flex-none">
    <Button
      size="lg"
      variant="outline"
      className="w-full text-base border-white text-[#034a39] hover:bg-[#034a39] hover:text-black"
    >
      اكتشف الجامعات
    </Button>
  </Link>
</div>
    </motion.div>
  </div>
</section>

      {/* Stats Section */}
      <section className="py-6 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-3 md:grid-cols-3 gap-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex flex-col items-center text-center"
                >
                  <div className="bg-primary/10 p-3 rounded-lg mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-[18px] font-bold text-primary mb-2">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Universities */}
   <section className="py-9">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="space-y-8"
    >

      {/* SECTION HEADER */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
          الجامعات المميزة
        </h2>

        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
          تصفح أفضل الجامعات المصرية وتعرف على البرامج والمتطلبات
        </p>
      </div>

      {/* UNIVERSITIES GRID */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {universities.map((uni) => (
          <motion.div key={uni.id} variants={itemVariants}>

            <div className="space-y-2">

              {/* IMAGE */}
              <div className="relative h-39 overflow-hidden rounded-[9px]">
                <img
                  src={uni.image}
                  alt={uni.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/20" />

                {/* RANK */}
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-black text-[10px] font-bold px-2 py-1 rounded-full">
                  #{uni.ranking}
                </div>
              </div>

              {/* CONTENT */}
              <div className="space-y-1 px-1">

                <h3 className="font-bold text-sm sm:text-base text-foreground line-clamp-1">
                  {uni.name}
                </h3>

                

                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>
                    البرامج: {uni.programs}
                  </span>

                  <span>
                    القبول: {uni.acceptance}
                  </span>
                </div>

                <Link href={`/universities/${uni.id}`}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-0 h-auto text-xs text-primary hover:bg-transparent"
                  >
                    المزيد
                    <ArrowLeft className="w-3 h-3 mr-1" />
                  </Button>
                </Link>

              </div>

            </div>

          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <div className="text-center pt-4">
        <Link href="/universities">
          <Button variant="outline" size="lg" className="rounded-xl">
            اكتشف جميع الجامعات
          </Button>
        </Link>
      </div>

    </motion.div>
  </div>
</section>

      {/* How It Works */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="text-center space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">كيفية التقديم</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                عملية سهلة وواضحة في خطوات بسيطة
              </p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {[
                { step: 1, title: 'إنشاء الحساب', desc: 'اقضِ أقل من دقيقة لإنشاء حسابك' },
                { step: 2, title: 'ملء البيانات', desc: 'أدخل بياناتك الشخصية والتعليمية' },
                { step: 3, title: 'رفع المستندات', desc: 'أرفق شهاداتك ووثائقك بسهولة' },
                { step: 4, title: 'التقديم', desc: 'اختر الجامعات واكمل التقديم' },
              ].map((item, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-12 h-12 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="text-center pt-6">
              <Link href="/how-it-works">
                <Button variant="outline" size="lg">
                  تفاصيل أكثر
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="text-center space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">قصص النجاح</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                اقرأ تجارب الطلاب الذين وثقوا بنا
              </p>
            </div>

           <motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2"
>
  {testimonials.map((testimonial) => (
    <motion.div
      key={testimonial.id}
      variants={itemVariants}
      className="min-w-[85%] sm:min-w-[400px] snap-center"
    >
      <Card className="h-full p-5 rounded-3xl border border-border bg-background/80 backdrop-blur-sm">

        {/* STARS */}
        <div className="flex gap-1 mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className="fill-yellow-400 text-yellow-400"
            />
          ))}
        </div>

        {/* TEXT */}
        <p className="text-sm leading-7 text-foreground mb-5">
          &quot;{testimonial.text}&quot;
        </p>

        {/* USER */}
        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-full overflow-hidden">
            <img
              src={testimonial.image}
              alt={testimonial.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <p className="font-semibold text-sm text-foreground">
              {testimonial.name}
            </p>

            <p className="text-xs text-muted-foreground">
              {testimonial.university}
            </p>
          </div>

        </div>

      </Card>
    </motion.div>
  ))}
</motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">

  {/* BACKGROUND IMAGE */}
  <div className="absolute inset-0">
    <img
      src="https://unitededucation.com/_next/image?url=img%2Fcontact%20us-12.webp&w=3840&q=75"
      alt="Students"
      className="w-full h-full object-cover"
    />

    {/* OVERLAY */}
    <div className="absolute inset-0 bg-black/60" />
  </div>

  {/* CONTENT */}
  <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl sm:text-4xl font-bold text-white">
        هل أنت مستعد؟
      </h2>

      <p className="text-lg text-white/90 mt-2">
        ابدأ رحلتك نحو حلمك الأكاديمي اليوم
      </p>
    </motion.div>

    <Link href="/apply">
      <Button
        size="lg"
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-xl"
      >
        ابدأ التقديم الآن
      </Button>
    </Link>

  </div>
</section>

<section className="py-20 bg-background">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

    {/* HEADER */}
    <div className="text-center space-y-2">
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
        تواصل معنا
      </h2>

      <p className="text-muted-foreground">
        تابعنا على منصات التواصل الاجتماعي
      </p>
    </div>

    {/* SOCIAL ICONS */}
    <div className="flex items-center justify-center gap-4">

      {/* FACEBOOK */}
      <a
        href="https://www.facebook.com/profile.php?id=61579193046396&ref=PROFILE_EDIT_xav_ig_profile_page_web#"
        target="_blank"
        className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl hover:scale-110 transition"
      >
        <FaFacebookF />
      </a>

      {/* INSTAGRAM */}
      <a
        href="https://www.instagram.com/iris_edu_/"
        target="_blank"
        className="w-14 h-14 rounded-[12px] bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 text-white flex items-center justify-center text-2xl hover:scale-110 transition"
      >
        <FaInstagram />
      </a>

      {/* TIKTOK */}
      <a
        href="https://www.tiktok.com/@iris_educatin?fbclid=IwY2xjawSAfRhleHRuA2FlbQIxMABicmlkETFkU01sUVR5TlVKemsxQXBDc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHoXaeSkzy1ZZhitoJGb2Q-d6DQGmKYCsnIvBWgRGy_OAFdmgrxpB7npYVHyi_aem_EFzf2-nVc746W3gad-kyeA"
        target="_blank"
        className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center text-2xl hover:scale-110 transition"
      >
        <FaTiktok />
      </a>

    </div>

    {/* MAP */}
    <div className="overflow-hidden rounded-[12px] border border-border shadow-lg">

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.355048852091!2d31.235711!3d30.044420!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145840c7b1f6e4b1%3A0x4d4d0f5b4f3b5b2!2sCairo%2C%20Egypt!5e0!3m2!1sen!2seg!4v1710000000000!5m2!1sen!2seg"
        width="100%"
        height="260"
        loading="lazy"
        className="border-0"
      />

    </div>

  </div>
</section>

      <Footer />
    </main>
  )
}
