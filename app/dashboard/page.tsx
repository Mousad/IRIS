'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { FileText, Clock, CheckCircle, LogOut } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const applications = [
    {
      id: 1,
      university: 'جامعة القاهرة',
      status: 'قيد المراجعة',
      submittedDate: '2024-03-15',
      statusColor: 'bg-blue-100 text-blue-800',
      icon: Clock,
    },
    {
      id: 2,
      university: 'جامعة عين شمس',
      status: 'موافق عليه',
      submittedDate: '2024-03-10',
      statusColor: 'bg-green-100 text-green-800',
      icon: CheckCircle,
    },
    {
      id: 3,
      university: 'جامعة الإسكندرية',
      status: 'قيد الانتظار',
      submittedDate: '2024-03-05',
      statusColor: 'bg-yellow-100 text-yellow-800',
      icon: FileText,
    },
  ]

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-start"
          >
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-foreground">لوحة التحكم</h1>
              <p className="text-muted-foreground">مرحبًا! إليك حالة طلباتك</p>
            </div>
            <Link href="/">
              <Button variant="outline" className="gap-2">
                <LogOut size={16} />
                تسجيل الخروج
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Overview Cards */}
      <section className="py-12 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'إجمالي الطلبات', value: '3', color: 'text-primary' },
              { label: 'موافق عليه', value: '1', color: 'text-green-600' },
              { label: 'قيد المراجعة', value: '2', color: 'text-blue-600' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 border border-border text-center">
                  <p className="text-muted-foreground text-sm mb-2">{item.label}</p>
                  <p className={`text-3xl font-bold ${item.color}`}>{item.value}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">طلباتك</h2>
          <div className="space-y-4">
            {applications.map((app, i) => {
              const Icon = app.icon
              return (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-6 border border-border hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Icon className={`w-6 h-6 ${app.statusColor.replace('100', '600').replace('text', 'text')}`} />
                        <div>
                          <h3 className="font-bold text-foreground">{app.university}</h3>
                          <p className="text-sm text-muted-foreground">قدمت في {new Date(app.submittedDate).toLocaleDateString('ar-EG')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-4 py-2 rounded-lg text-sm font-semibold ${app.statusColor}`}>
                          {app.status}
                        </span>
                        <Button variant="outline" size="sm">
                          عرض التفاصيل
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">إجراءات سريعة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/apply">
              <Card className="p-6 border border-border hover:shadow-lg transition-shadow cursor-pointer">
                <h3 className="font-bold text-foreground mb-2">تقديم جديد</h3>
                <p className="text-sm text-muted-foreground">تقدم لجامعة أخرى</p>
              </Card>
            </Link>
            <Link href="/universities">
              <Card className="p-6 border border-border hover:shadow-lg transition-shadow cursor-pointer">
                <h3 className="font-bold text-foreground mb-2">اكتشف الجامعات</h3>
                <p className="text-sm text-muted-foreground">اعرف المزيد عن جامعات أخرى</p>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
