// HeroSection.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import card1 from "../../assets/WhatsApp Image 2026-04-05 at 4.08.55 PM.jpeg";
import card2 from "../../assets/WhatsApp Image 2026-04-05 at 4.09.11 PM.jpeg";
import card3 from "../../assets/WhatsApp Image 2026-04-05 at 4.09.31 PM.jpeg";
import card4 from "../../assets/WhatsApp Image 2026-04-05 at 4.09.50 PM.jpeg";
import card5 from "../../assets/WhatsApp Image 2026-04-05 at 4.10.03 PM.jpeg";
import card6 from "../../assets/WhatsApp Image 2026-04-05 at 4.10.17 PM.jpeg";
import log from "../../assets/ChatGPT Image Oct 5, 2025, 10_22_40 PM.png"; // شعار الأنثور

const cards = [
  { id: 1, image: card1, trend: ' ', title: 'التمور والعسل والقهوة' },
  { id: 2, image: card2, trend: ' ', title: 'الزيوت والأعشاب' },
  { id: 3, image: card3, trend: ' ', title: 'التوابل والصوصات' },
  { id: 4, image: card4, trend: ' ', title: 'المنتجات البحرية' },
  { id: 5, image: card5, trend: ' ', title: 'مستلزمات الشواء والرحلات' },
  { id: 6, image: card6, trend: ' ', title: 'الخضروات والفواكة' },
];

// خريطة ربط عناوين الكروت مع فلاتر المتجر الموجودة
const categoryMap = {
  'التمور والعسل والقهوة': 'التمور والعسل والقهوة',
  'الزيوت والأعشاب': 'الزيوت والأعشاب',
  'التوابل والصوصات': 'التوابل والصوصات',
  'المنتجات البحرية': 'المنتجات البحرية',
  'مستلزمات الشواء والرحلات': 'مستلزمات الشواء والرحلات',
  'الخضروات والفواكة': 'الخضروات والفواكة',
};

const HeroSection = () => {
  const navigate = useNavigate();

  const handleClick = (title) => {
    const category = categoryMap[title] || title;
    navigate(`/shop?category=${encodeURIComponent(category)}`);
  };

  return (
    <section className='px-4 py-8'>
      <div className="relative text-center" dir="rtl">
        <h2 className="text-[32px] font-normal text-[#7c3d23] mb-1">أستكشف مجموعاتنا المميزة</h2>
        <p className="text-[32px] font-bold text-[#3c3c3c] mb-4">عبر أقسامنا الفريدة</p>

        <div className="flex items-center justify-center gap-3 relative z-10">
          <span className="flex-1 max-w-[100px] h-px bg-[#c8c5b9]"></span>
          <img src={log} alt="شعار الأنثور" className="h-20 w-auto object-contain" />
          <span className="flex-1 max-w-[100px] h-px bg-[#c8c5b9]"></span>
        </div>
      </div>

      {/* الشبكة: 2 أعمدة في الجوال، 3 أعمدة في الكمبيوتر */}
      <div className='grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-6'>
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleClick(card.title)}
            className='relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300 aspect-[3/4] focus:outline-none focus:ring-2 focus:ring-amber-500'
            type="button"
          >
            <img
              src={card.image}
              alt={card.title}
              className='w-full h-full object-cover transform hover:scale-105 transition-transform duration-300'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col items-center justify-end p-4'>
              <p className='text-xs md:text-sm font-medium text-gray-200'>{card.trend}</p>
              <h4 className='text-lg md:text-xl font-bold text-white mt-1 text-center'>{card.title}</h4>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
