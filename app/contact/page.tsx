'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('[v0] Contact form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

 return (
  <main className="min-h-screen bg-background">
    <Navbar />

    {/* HERO */}
  <section className="relative py-24 flex items-center justify-center text-center">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('https://unitededucation.com/_next/image?url=img%2Fcontact%20us-12.webp&w=3840&q=75')", // 👈 حط صورتك هنا
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Content */}
  <div className="relative z-10 max-w-5xl px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h1 className="text-5xl font-bold text-white">
        تواصل معنا
      </h1>

      <p className="text-white/80 text-lg max-w-2xl mx-auto">
        نحن هنا للإجابة على جميع استفساراتك ومساعدتك في أي وقت
      </p>
    </motion.div>
  </div>

</section>  

    {/* CONTACT CONTENT */}
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12">

        {/* LEFT SIDE - INFO */}
        <div className="space-y-6">

          {/* Contact Cards */}
          <div className="space-y-4">
            {[
              { icon: Mail, title: "البريد الإلكتروني", content: "info@iris.edu", link: "mailto:info@iris.edu" },
              { icon: Phone, title: "الهاتف", content: "+20 1234567890", link: "tel:+201234567890" },
              { icon: MapPin, title: "العنوان", content: "القاهرة، مصر", link: "#" },
            ].map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={i}
                  href={item.link}
                  whileHover={{ scale: 1.03 }}
                  className="block"
                >
                  <Card className="p-5 flex items-center gap-4 border bg-white/60 backdrop-blur-md hover:shadow-xl transition">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.content}
                      </p>
                    </div>
                  </Card>
                </motion.a>
              );
            })}
          </div>

          {/* WhatsApp CTA */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-2xl bg-green-50 border border-green-200"
          >
            <MessageCircle className="w-10 h-10 text-green-600 mb-3" />
            <h3 className="text-xl font-bold text-green-900">
              دعم فوري عبر WhatsApp
            </h3>
            <p className="text-green-700 text-sm mb-4">
              أسرع طريقة للتواصل معنا
            </p>

            <a href="https://wa.me/201234567890" target="_blank">
              <Button className="bg-green-600 hover:bg-green-700">
                ابدأ المحادثة
              </Button>
            </a>
          </motion.div>

        </div>

        {/* RIGHT SIDE - FORM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 rounded-2xl shadow-lg border">
            <h2 className="text-2xl font-bold mb-6">
              ارسل رسالة
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="الاسم"
                  required
                />

                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="البريد الإلكتروني"
                  required
                />
              </div>

              <Input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="الموضوع"
                required
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                placeholder="اكتب رسالتك..."
                className="w-full px-4 py-3 border rounded-lg bg-background focus:ring-2 focus:ring-primary outline-none"
                required
              />

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
              >
                {submitted ? "تم الإرسال ✔" : "إرسال الرسالة"}
              </Button>
            </form>
          </Card>
        </motion.div>

      </div>
    </section>

    <Footer />
  </main>
);
}
