import connectDB from '@/lib/db';
import Product from '@/models/Product';
import Category from '@/models/Category';
import Course from '@/models/Course';
import Link from 'next/link';
import ProductCard from '@/components/shop/ProductCard';
import CourseCard from '@/components/courses/CourseCard';
import LadderDivider from '@/components/layout/LadderDivider';

export const revalidate = 60;

async function getHomeData() {
  await connectDB();

  const prioritySlugs = [
    'dev-board',
    'plc',
    'sensor',
    'module',
    'robot-kits-chassis',
    'motor-actuator',
    'single-board-computer',
    'display-led',
  ];
  const latestProductSlugs = ['dev-board', 'plc'];

  const allCatsRaw = await Category.find({}).lean();

  const latestCatIds = allCatsRaw
    .filter((c) => latestProductSlugs.includes(c.slug))
    .map((c) => c._id);

  const [products, courses] = await Promise.all([
    Product.find({
      isActive: true,
      stock_qty: { $gt: 0 },
      category: { $in: latestCatIds },
    })
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .limit(8)
      .lean(),
    Course.find({ isActive: true }).sort({ createdAt: -1 }).limit(6).lean(),
  ]);

  const sortedCategories = allCatsRaw
    .sort((a, b) => {
      const aIdx = prioritySlugs.indexOf(a.slug);
      const bIdx = prioritySlugs.indexOf(b.slug);
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
      if (aIdx !== -1) return -1;
      if (bIdx !== -1) return 1;
      return a.name.localeCompare(b.name);
    })
    .slice(0, 8);

  return JSON.parse(
    JSON.stringify({ products, categories: sortedCategories, courses })
  );
}

export default async function HomePage() {
  const { products, categories, courses } = await getHomeData();

  return (
    <div>
      {/* HERO SECTION - MOBILE COMPACT & UPDATED SINHALA COPY */}
      <section className="relative overflow-hidden bg-[#131B22] text-white">
        <div className="max-w-7xl mx-auto px-5 py-6 md:py-20 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-[11px] md:text-xs tracking-wide text-[#F5A623] font-semibold mb-2">
              ශ්‍රී ලංකාවේ PLC, Robotics පාඨමාලා සහ ඉලෙක්ට්‍රොනික උපාංග ආයතනය
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-2xl md:text-5xl font-bold leading-snug mb-3">
              ප්‍රායෝගික පාඨමාලා සමඟින් නවීන තාක්ෂණය ඉගෙන ගන්න.
            </h1>
            <p className="text-slate-300 text-xs md:text-base mb-4 max-w-xl leading-relaxed">
              දරුවන් සඳහා රොබෝ තාක්ෂණය (AI & Kids Robotics), තරුණ ඔබ සඳහා PLC පාඨමාලා (PLC Programming) සහ ඔබට අවශ්‍ය ඉලෙක්ට්‍රොනික උපාංග (Electronics Shop) එකම තැනකින්.
            </p>

            {/* 3 MAIN BILINGUAL ACTION BUTTONS */}
            <div className="flex flex-col gap-2.5 max-w-md">
              <Link
                href="/courses"
                className="bg-[#F5A623] text-[#131B22] px-4 py-2.5 rounded-lg hover:bg-[#e0951a] transition-colors text-center shadow-md flex flex-col items-center"
              >
                <span className="font-bold text-sm md:text-base">
                  දරුවන්ගේ රොබෝ තාක්ෂණ පාඨමාලාවට එක්වන්න
                </span>
                <span className="text-[11px] font-semibold opacity-85">
                  Kids Robotics & AI Course
                </span>
              </Link>

              <Link
                href="/courses"
                className="bg-[#2C6E9E] text-white px-4 py-2.5 rounded-lg hover:bg-[#235880] transition-colors text-center shadow-md flex flex-col items-center"
              >
                <span className="font-bold text-sm md:text-base">
                  PLC සහ Automation ප්‍රායෝගිකව ඉගෙන ගන්න
                </span>
                <span className="text-[11px] font-medium text-blue-100">
                  Practical PLC & Automation Training
                </span>
              </Link>

              <Link
                href="/shop"
                className="border border-slate-500 text-white px-4 py-2.5 rounded-lg hover:border-slate-300 hover:bg-white/5 transition-colors text-center flex flex-col items-center"
              >
                <span className="font-semibold text-sm md:text-base">
                  ඉලෙක්ට්‍රොනික උපාංග මිලදී ගන්න
                </span>
                <span className="text-[11px] text-slate-300">
                  Shop Electronics & PLC Components
                </span>
              </Link>
            </div>

            <p className="mt-3 text-[11px] md:text-xs text-slate-400">
              ✓ දිවයින පුරා බෙදාහැරීම • ✓ ඇත්තම PLC උපකරණ • ✓ Bank Transfer පහසුකම
            </p>
          </div>

          {/* Signature — animated ladder logic diagram - desktop only */}
          <div className="hidden md:flex justify-center opacity-90">
            <svg width="320" height="220" viewBox="0 0 320 220">
              <line x1="20" y1="10" x2="20" y2="210" stroke="#2C6E9E" strokeWidth="3" />
              <line x1="300" y1="10" x2="300" y2="210" stroke="#2C6E9E" strokeWidth="3" />
              <line x1="20" y1="50" x2="120" y2="50" stroke="#475569" strokeWidth="2" />
              <line x1="112" y1="42" x2="112" y2="58" stroke="#F5A623" strokeWidth="2.5" />
              <line x1="128" y1="42" x2="128" y2="58" stroke="#F5A623" strokeWidth="2.5">
                <animate attributeName="stroke" values="#F5A623;#3F9142;#F5A623" dur="2.4s" repeatCount="indefinite" />
              </line>
              <line x1="120" y1="50" x2="300" y2="50" stroke="#475569" strokeWidth="2" />
              <circle cx="260" cy="50" r="10" fill="none" stroke="#3F9142" strokeWidth="2.5">
                <animate attributeName="stroke" values="#475569;#3F9142;#475569" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <line x1="20" y1="110" x2="140" y2="110" stroke="#475569" strokeWidth="2" />
              <line x1="132" y1="102" x2="132" y2="118" stroke="#64748B" strokeWidth="2.5" />
              <line x1="148" y1="102" x2="148" y2="118" stroke="#64748B" strokeWidth="2.5" />
              <line x1="140" y1="110" x2="300" y2="110" stroke="#475569" strokeWidth="2" />
              <circle cx="260" cy="110" r="10" fill="none" stroke="#475569" strokeWidth="2.5" />
              <line x1="20" y1="170" x2="100" y2="170" stroke="#475569" strokeWidth="2" />
              <line x1="92" y1="162" x2="92" y2="178" stroke="#64748B" strokeWidth="2.5" />
              <line x1="108" y1="162" x2="108" y2="178" stroke="#64748B" strokeWidth="2.5" />
              <line x1="100" y1="170" x2="300" y2="170" stroke="#475569" strokeWidth="2" />
              <circle cx="260" cy="170" r="10" fill="none" stroke="#475569" strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      </section>
      {/* Part 1 Hero section ekata pahalin me closing tags saha sections danna */}
      <section className="bg-white border-b border-slate-200 py-4 text-center grid sm:grid-cols-3">
        <div>✓ දිවයින පුරා බෙදාහැරීම</div>
        <div>✓ ඇත්තම PLC උපකරණ</div>
        <div>✓ Bank Transfer පහසුකම</div>
      </section>
      {/* Categories, Products, Courses, saha Built For sections */}
    </div>
  );
}


      {/* TRUST BAR - LOCAL */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div>
            <p className="font-bold text-slate-900">✓ දිවයින පුරා බෙදාහැරීම</p>
            <p className="text-sm text-slate-500">වැඩ කරන දින 2-3ක් ඇතුළත</p>
          </div>
          <div>
            <p className="font-bold text-slate-900">✓ ඇත්තම PLC උපකරණ</p>
            <p className="text-sm text-slate-500">Siemens / Mitsubishi පුහුණුව</p>
          </div>
          <div>
            <p className="font-bold text-slate-900">✓ බැංකු තැන්පතු (Bank Transfer)</p>
            <p className="text-sm text-slate-500">ක්‍රෙඩිට් කාඩ් අවශ්‍ය නැත</p>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-8">
          වර්ගය අනුව උපාංග තෝරන්න
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.length === 0 ? (
            <p className="text-slate-500 col-span-full text-sm">උපාංග වර්ග ළඟදීම එක් කෙරේ.</p>
          ) : (
            categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/shop?category=${cat.slug}`}
                className="border border-slate-200 rounded-lg p-4 text-center hover:border-[#2C6E9E] hover:shadow-sm transition-all bg-white group"
              >
                <p className="font-medium text-sm group-hover:text-[#2C6E9E]">{cat.name}</p>
              </Link>
            ))
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <LadderDivider />
      </div>

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-end mb-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
            නවතම ඉලෙක්ට්‍රොනික උපාංග
          </h2>
          <Link href="/shop" className="text-sm text-[#2C6E9E] font-medium hover:underline">
            සියල්ල බලන්න →
          </Link>
        </div>

        {products.length === 0 ? (
          <p className="text-slate-500 text-sm">තවමත් උපාංග ඇතුළත් කර නැත — ළඟදීම බලාපොරොත්තු වන්න.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <LadderDivider />
      </div>

      {/* COURSES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-end mb-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
            PLC සහ රොබෝ තාක්ෂණ පාඨමාලා
          </h2>
          <Link href="/courses" className="text-sm text-[#2C6E9E] font-medium hover:underline">
            සියලු පාඨමාලා බලන්න →
          </Link>
        </div>

        {courses.length === 0 ? (
          <p className="text-slate-500 text-sm">පාඨමාලා විස්තර ළඟදීම එක් කෙරේ.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        )}
      </section>

      {/* WHO WE TRAIN */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-8">
            මෙම පාඨමාලා සුදුසු කාටද?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-sm font-bold text-[#F5A623] mb-2">පාසල් දරුවන් සහ A/L සිසුන්</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                කුඩා කාලයේ සිටම රොබෝ තාක්ෂණය සහ ස්වයංක්‍රීයකරණය (Automation) ප්‍රායෝගිකව ඉගෙන ගෙන අනාගත වෘත්තීය මාවතකට පිවිසීමට කැමති සිසුන්ට.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-[#F5A623] mb-2">විශ්වවිද්‍යාල සහ කාර්මික විද්‍යාල සිසුන්</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                පළමු රැකියාවට යාමට පෙර ඇත්තම කාර්මික PLC උපකරණ අතින් අල්ලා ප්‍රායෝගික පළපුරුද්ද ලබා ගැනීමට බලාපොරොත්තු වන ඉංජිනේරු සිසුන්ට.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold text-[#F5A623] mb-2">කාර්මික ශිල්පීන් සහ ඉංජිනේරුවන්</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                නවීන Siemens PLC, VFD සහ රොබෝ පද්ධති පිළිබඳ දැනුම යාවත්කාලීන කරගෙන රැකියාවේ ඉහළටම යාමට බලාපොරොත්තු වන වෘත්තිකයන්ට.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
