'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, MapPin, Users } from 'lucide-react'
import { useState } from 'react'

export default function UniversitiesPage() {
  const [searchTerm, setSearchTerm] = useState('')

 const universities = [
  {
    id: 1,
    name: 'جامعة القاهرة',
    city: 'القاهرة',
    region: 'الشرقية',
    programs: 15,
    acceptance: '12%',
    ranking: '1',
    founded: 1908,
    image: 'https://i.pinimg.com/736x/7d/dc/e0/7ddce020427de4678703edd21160033d.jpg'
  },
  {
    id: 2,
    name: 'جامعة عين شمس',
    city: 'القاهرة',
    region: 'الشرقية',
    programs: 18,
    acceptance: '15%',
    ranking: '2',
    founded: 1950,
    image: 'https://i.pinimg.com/736x/4f/70/4f/4f704fe380b9553009c855b7b8b9b489.jpg'
  },
  {
    id: 3,
    name: 'جامعة الإسكندرية',
    city: 'الإسكندرية',
    region: 'الإسكندرية',
    programs: 12,
    acceptance: '18%',
    ranking: '3',
    founded: 1942,
    image: 'https://i.pinimg.com/736x/b7/f9/bb/b7f9bb0d3d6ea0d70efea6df7c83c63e.jpg'
  },
  {
    id: 4,
    name: 'جامعة المنصورة',
    city: 'المنصورة',
    region: 'الدقهلية',
    programs: 10,
    acceptance: '20%',
    ranking: '4',
    founded: 1972,
    image: 'https://i.pinimg.com/1200x/bc/02/cf/bc02cf6ec1bbe2debab39443351de781.jpg'
  },
  {
    id: 5,
    name: 'جامعة أسيوط',
    city: 'أسيوط',
    region: 'أسيوط',
    programs: 9,
    acceptance: '22%',
    ranking: '5',
    founded: 1957,
    image: 'https://i.pinimg.com/736x/05/f7/bd/05f7bd6c999dca7a582918bbcb238342.jpg'
  },
  {
    id: 6,
    name: 'جامعة الأزهر',
    city: 'القاهرة',
    region: 'الشرقية',
    programs: 8,
    acceptance: '25%',
    ranking: '6',
    founded: 1961,
    image: 'https://i.pinimg.com/736x/af/12/cb/af12cb75003873f0f9691097214864f4.jpg'
  },
  {
    id: 7,
    name: 'جامعة القناة',
    city: 'الإسماعيلية',
    region: 'الإسماعيلية',
    programs: 7,
    acceptance: '28%',
    ranking: '7',
    founded: 1976,
    image: 'https://i.pinimg.com/1200x/53/b9/f6/53b9f64cc063146bca3b2d5d026d0e86.jpg'
  },
  {
    id: 8,
    name: 'جامعة سوهاج',
    city: 'سوهاج',
    region: 'سوهاج',
    programs: 6,
    acceptance: '30%',
    ranking: '8',
    founded: 1975,
    image: 'https://i.pinimg.com/1200x/a5/f7/48/a5f748184c633b5c181bdbd169f7d5dc.jpg'
  },
  {
    id: 9,
    name: 'جامعة المنيا',
    city: 'المنيا',
    region: 'المنيا',
    programs: 7,
    acceptance: '26%',
    ranking: '9',
    founded: 1976,
    image: 'https://i.pinimg.com/1200x/42/9c/2f/429c2f068c2831b082215157f540d204.jpg'
  },
  {
    id: 10,
    name: 'جامعة جنوب الوادي',
    city: 'أسوان',
    region: 'أسوان',
    programs: 5,
    acceptance: '32%',
    ranking: '10',
    founded: 2000,
    image: 'https://i.pinimg.com/736x/c4/d8/03/c4d803124299023018aaa68e9da91966.jpg'
  },
];

  const filteredUniversities = universities.filter(uni =>
    uni.name.includes(searchTerm) || uni.city.includes(searchTerm)
  )

  return (
    <main className="min-h-screen">
      <Navbar />

    <section className="relative py-24 flex items-center justify-center text-center">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('https://unitededucation.com/_next/image?url=img%2F%D8%AC%D8%A7%D9%85%D8%B9%D8%A7%D8%AA%D9%86%D8%A7-07~1.webp&w=3840&q=75')" // 👈 صورة جامعات / طلاب / مباني تعليم
    }}
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60" />

  {/* Content */}
  <div className="relative z-10 max-w-5xl px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <h1 className="text-4xl sm:text-5xl font-bold text-white">
        الجامعات المصرية
      </h1>

      <p className="text-lg text-white/80 max-w-2xl mx-auto">
        اكتشف أفضل الجامعات المصرية واختر ما يناسب حلمك الأكاديمي
      </p>
    </motion.div>
  </div>

</section>

      {/* Search Section */}
      <section className="py-12 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <Search className="absolute right-4 top-3 text-muted-foreground" size={20} />
            <Input
              placeholder="ابحث عن الجامعة أو المدينة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-4 pr-12 h-12 text-base"
            />
          </div>
        </div>
      </section>

      {/* Universities Grid */}
     <section className="py-20">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {filteredUniversities.map((uni, index) => (
        <motion.div
          key={uni.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05, duration: 0.4 }}
        >
          <Card className="h-full overflow-hidden border hover:shadow-xl transition">

            {/* IMAGE */}
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src={uni.image || "/uni-placeholder.jpg"} // 👈 مهم
                alt={uni.name}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-black/30" />

              {/* ranking badge */}
              <span className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                #{uni.ranking}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-6 space-y-4">

              <h3 className="font-bold text-lg text-foreground">
                {uni.name}
              </h3>

              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin size={16} />
                {uni.city}
              </div>

              <div className="space-y-2 text-sm border-t pt-3">
                <p>
                  <span className="font-semibold">البرامج:</span>{" "}
                  {uni.programs} برنامج
                </p>

                <p>
                  <span className="font-semibold">معدل القبول:</span>{" "}
                  {uni.acceptance}
                </p>

                <p className="text-muted-foreground">
                  <span className="font-semibold">سنة التأسيس:</span>{" "}
                  {uni.founded}
                </p>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-2 pt-2">
                <Link href={`/universities/${uni.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    التفاصيل
                  </Button>
                </Link>

                <Link href="/apply" className="flex-1">
                  <Button className="w-full bg-secondary hover:bg-secondary/90">
                    تقديم
                  </Button>
                </Link>
              </div>

            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>

    {/* empty state */}
    {filteredUniversities.length === 0 && (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">
          لم يتم العثور على جامعات. حاول البحث مجددًا.
        </p>
      </div>
    )}

  </div>
</section>

      <Footer />
    </main>
  )
}
