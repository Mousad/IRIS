'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { Upload, CheckCircle, AlertCircle, Loader } from 'lucide-react'

export default function ApplyPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, boolean>>({})

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    nationalId: '',
    birthDate: '',
    gender: '',
    address: '',
    highSchoolGrade: '',
    graduationYear: '',
    specialization: '',
    preferredUniversities: '',
    document: null,
  })

  const totalSteps = 5

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fileType: string) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      // Simulate Vercel Blob upload
      await new Promise(resolve => setTimeout(resolve, 1500))
      setUploadedFiles(prev => ({ ...prev, [fileType]: true }))
      console.log(`[v0] File uploaded: ${fileType}`)
    } catch (error) {
      console.error('[v0] Upload failed:', error)
    } finally {
      setUploading(false)
    }
  }

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000))
      console.log('[v0] Form submitted:', formData)
      alert('تم استلام طلبك بنجاح! سيتم التواصل معك قريبًا.')
      setCurrentStep(1)
    } catch (error) {
      console.error('[v0] Submission failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const renderStep = () => {
    const containerVariants = {
      hidden: { opacity: 0, x: 20 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    }

    switch (currentStep) {
      case 1:
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">المعلومات الشخصية</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName">الاسم الكامل</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="أدخل اسمك الكامل"
                  className="mt-2"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">البريد الإلكتروني</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="example@email.com"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">رقم الهاتف</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+201234567890"
                    className="mt-2"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="nationalId">رقم الهوية</Label>
                  <Input
                    id="nationalId"
                    name="nationalId"
                    value={formData.nationalId}
                    onChange={handleInputChange}
                    placeholder="رقم هويتك"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="birthDate">تاريخ الميلاد</Label>
                  <Input
                    id="birthDate"
                    name="birthDate"
                    type="date"
                    value={formData.birthDate}
                    onChange={handleInputChange}
                    className="mt-2"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gender">الجنس</Label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full mt-2 px-3 py-2 border border-input rounded-md bg-background"
                  >
                    <option value="">اختر</option>
                    <option value="male">ذكر</option>
                    <option value="female">أنثى</option>
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="address">العنوان</Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="عنوانك الكامل"
                  className="mt-2"
                />
              </div>
            </div>
          </motion.div>
        )

      case 2:
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">خلفيتك التعليمية</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="highSchoolGrade">معدل الثانوية العامة</Label>
                <Input
                  id="highSchoolGrade"
                  name="highSchoolGrade"
                  type="number"
                  value={formData.highSchoolGrade}
                  onChange={handleInputChange}
                  placeholder="مثال: 95.5"
                  min="0"
                  max="100"
                  step="0.1"
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="graduationYear">سنة التخرج</Label>
                <Input
                  id="graduationYear"
                  name="graduationYear"
                  type="number"
                  value={formData.graduationYear}
                  onChange={handleInputChange}
                  placeholder="مثال: 2024"
                  min="2020"
                  max="2025"
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="specialization">التخصص</Label>
                <select
                  id="specialization"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleInputChange}
                  className="w-full mt-2 px-3 py-2 border border-input rounded-md bg-background"
                >
                  <option value="">اختر التخصص</option>
                  <option value="science">علمي</option>
                  <option value="literature">أدبي</option>
                  <option value="commerce">تجاري</option>
                </select>
              </div>
            </div>
          </motion.div>
        )

      case 3:
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">اختيار الجامعات</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="preferredUniversities">الجامعات المفضلة</Label>
                <p className="text-sm text-muted-foreground mt-1 mb-3">اختر حتى 3 جامعات</p>
                <div className="space-y-2">
                  {[
                    'جامعة القاهرة',
                    'جامعة عين شمس',
                    'جامعة الإسكندرية',
                    'جامعة المنصورة',
                    'جامعة أسيوط',
                    'جامعة الأزهر',
                  ].map((uni) => (
                    <label key={uni} className="flex items-center gap-3 p-3 border border-input rounded-lg hover:bg-card cursor-pointer">
                      <input type="checkbox" className="rounded" />
                      <span className="text-foreground">{uni}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )

      case 4:
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">رفع المستندات</h2>
            <p className="text-muted-foreground">أرفق المستندات المطلوبة (صيغة PDF أو صورة)</p>
            <div className="space-y-4">
              {['شهادة الثانوية العامة', 'جواز السفر/الهوية', 'صورة شخصية'].map((doc) => (
                <div key={doc}>
                  <label className="flex items-center justify-center gap-3 p-6 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-card transition">
                    <input
                      type="file"
                      accept=".pdf,.jpg,.png,.jpeg"
                      onChange={(e) => handleFileUpload(e, doc)}
                      className="hidden"
                      disabled={uploading}
                    />
                    <div className="text-center">
                      {uploadedFiles[doc] ? (
                        <>
                          <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                          <p className="font-semibold text-foreground text-sm">{doc}</p>
                          <p className="text-xs text-muted-foreground">تم الرفع بنجاح</p>
                        </>
                      ) : uploading ? (
                        <>
                          <Loader className="w-8 h-8 text-primary mx-auto mb-2 animate-spin" />
                          <p className="font-semibold text-foreground text-sm">جاري الرفع...</p>
                        </>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-primary mx-auto mb-2" />
                          <p className="font-semibold text-foreground text-sm">{doc}</p>
                          <p className="text-xs text-muted-foreground">انقر لاختيار الملف</p>
                        </>
                      )}
                    </div>
                  </label>
                </div>
              ))}
            </div>
          </motion.div>
        )

      case 5:
        return (
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">المراجعة والتأكيد</h2>
            <Card className="p-6 border border-border space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">الاسم</p>
                <p className="font-semibold text-foreground">{formData.fullName || 'لم يتم ملء'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">البريد الإلكتروني</p>
                <p className="font-semibold text-foreground">{formData.email || 'لم يتم ملء'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">رقم الهاتف</p>
                <p className="font-semibold text-foreground">{formData.phone || 'لم يتم ملء'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">معدل الثانوية</p>
                <p className="font-semibold text-foreground">{formData.highSchoolGrade || 'لم يتم ملء'}</p>
              </div>
            </Card>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                ✓ تأكد من صحة جميع البيانات قبل الضغط على زر الإرسال
              </p>
            </div>
          </motion.div>
        )

      default:
        return null
    }
  }

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">نموذج التقديم</h1>
          <p className="text-muted-foreground">أكمل النموذج خطوة بخطوة</p>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="sticky top-16 z-40 bg-background border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-foreground">الخطوة {currentStep} من {totalSteps}</p>
            <p className="text-sm text-muted-foreground">{Math.round((currentStep / totalSteps) * 100)}%</p>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-primary h-full"
              initial={{ width: 0 }}
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </section>

      {/* Form Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8 border border-border">
            {renderStep()}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-12 pt-8 border-t border-border">
              <Button
                onClick={handlePreviousStep}
                disabled={currentStep === 1}
                variant="outline"
                className="flex-1"
              >
                السابق
              </Button>
              {currentStep === totalSteps ? (
                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 bg-secondary hover:bg-secondary/90"
                >
                  {loading ? 'جاري الإرسال...' : 'إرسال الطلب'}
                </Button>
              ) : (
                <Button
                  onClick={handleNextStep}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  التالي
                </Button>
              )}
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
