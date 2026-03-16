"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

export default function Experience() {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const exp2Images = [
    "/image/exp2.jpg",      
    "/image/exp2-2.jpg",    
    "/image/exp2-3.jpg",    
  ];

  const [currentExp2Image, setCurrentExp2Image] = useState(0);
  // 🛠️ State ใหม่สำหรับกำหนดทิศทางการเลื่อน (ซ้าย หรือ ขวา)
  const [direction, setDirection] = useState(1); 

  // 🛠️ ฟังก์ชันเปลี่ยนรูปไปข้างหน้า
  const nextSlide = () => {
    setDirection(1);
    setCurrentExp2Image((prev) => (prev === exp2Images.length - 1 ? 0 : prev + 1));
  };

  // 🛠️ ฟังก์ชันเปลี่ยนรูปย้อนกลับ
  const prevSlide = () => {
    setDirection(-1);
    setCurrentExp2Image((prev) => (prev === 0 ? exp2Images.length - 1 : prev - 1));
  };

  // 🛠️ ฟังก์ชันกดที่จุดไข่ปลา
  const goToSlide = (index: number) => {
    setDirection(index > currentExp2Image ? 1 : -1);
    setCurrentExp2Image(index);
  };

  // 🛠️ รีเซ็ตเวลาอัตโนมัติทุกครั้งที่มีการเปลี่ยนรูป (ป้องกันการเลื่อนซ้อนกัน)
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000); // ปรับเวลาเป็น 4 วินาทีให้คนดูมีเวลาอ่านรูป
    return () => clearInterval(timer);
  }, [currentExp2Image]); 

  const slideVariants: Variants = {
    hidden: (dir: number) => ({ opacity: 0, x: dir > 0 ? 50 : -50 }),
    visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeInOut" } },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -50 : 50, transition: { duration: 0.4, ease: "easeInOut" } })
  };

  return (
    <section id="experience" className="py-32 px-4 sm:px-6 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
            ประสบการณ์การทำงาน <span className="text-sky-600">(Experience)</span>
          </h2>
          <p className="text-lg text-gray-500 font-light max-w-2xl mx-auto px-4">
            เส้นทางการเรียนรู้และการพัฒนาทักษะ เพื่อก้าวสู่การเป็นนักพัฒนามืออาชีพ
          </p>
        </motion.div>
        
        <div className="max-w-4xl mx-auto space-y-16 md:space-y-24">
          
          {/* 💼 ประสบการณ์ที่ 1: Guts Investigation */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col md:flex-row gap-6 md:gap-12 group"
          >
            <div className="md:w-1/4 pt-2">
              <span className="inline-block px-4 py-1.5 bg-black text-white text-sm font-semibold rounded-full tracking-wider shadow-sm">
                9 มิ.ย. - 26 ก.ย. 2025
              </span>
            </div>

            <div className="md:w-3/4 pb-12 border-b border-gray-100 group-hover:border-gray-300 transition-colors duration-500">
              <h3 className="text-2xl md:text-3xl font-bold text-black mb-2">บริษัทรักษาความปลอดภัย กัทส์ อินเวสติเกชั่น จำกัด</h3>
              <p className="text-sky-600 font-semibold text-lg mb-6">ฝึกงานตำแหน่ง เจ้าหน้าที่พัฒนาระบบ</p>

              <div className="w-full h-64 md:h-[400px] bg-zinc-900 rounded-3xl overflow-hidden relative mb-8 shadow-lg group-hover:shadow-2xl transition-shadow duration-500 flex items-center justify-center">
                <video 
                  src="/video/exp1.MP4" 
                  poster="/image/thumbnail.jpg" 
                  controls 
                  playsInline 
                  preload="metadata" 
                  className="h-full w-auto max-w-full object-contain"
                /> 
              </div>

              <div className="text-gray-600 font-light leading-relaxed space-y-4">
                <p>
                  ผมเคยได้รับโอกาสไปฝึกงานที่บริษัทรักษาความปลอดภัย กัทส์ อินเวสติเกชั่น จำกัด ซึ่งเป็นบริษัทรักษาความปลอดภัยแบบครบวงจร และผมได้รับโอกาสจากทีมพัฒนาระบบมอบหมายให้พัฒนาระบบตรวจจับอัจฉริยะด้วยกล้องวงจรปิด เป็นเว็บแอปพลิเคชันที่ใช้ AI ในการตรวจจับวัตถุอันตรายหรือพฤติกรรมผิดปกติ และได้รับการชื่นชมจากท่านประธานบริษัท รายละเอียดงานที่รับผิดชอบมีดังนี้:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-500 marker:text-sky-500">
                  <li>พัฒนาเว็บแอปพลิเคชัน ด้วย Django Framework</li>
                  <li>ออกแบบฐานข้อมูล MySQL เพื่อรองรับการทำงานของระบบ</li>
                  <li>พัฒนาโมเดลสำหรับตรวจจับวัตถุอันตรายและพฤติกรรมผิดปกติ ด้วย YOLOv11</li>
                  <li>ใช้ Library อย่าง OpenCV เพื่อเขียนโปรแกรมสำหรับประมวลผลภาพจากกล้องวงจรปิด</li>
                  <li>ได้ศึกษาและเก็บข้อมูลระบบการทำงานในพื้นที่จริง</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* 🎓 ประสบการณ์ที่ 2: โปรเจกต์เยี่ยมบ้าน (สไลด์โชว์ เลื่อนเองได้) */}
          <motion.div 
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col md:flex-row gap-6 md:gap-12 group"
          >
            <div className="md:w-1/4 pt-2">
              <span className="inline-block px-4 py-1.5 bg-gray-100 text-gray-500 text-sm font-semibold rounded-full tracking-wider shadow-sm">
               11 ก.ค. - 26 ธ.ค. 2024
              </span>
            </div>

            <div className="md:w-3/4 pb-12 border-b border-gray-100 group-hover:border-gray-300 transition-colors duration-500">
              <h3 className="text-xl md:text-2xl font-bold text-black mb-2">พัฒนาระบบการเยี่ยมบ้านนักเรียน โรงเรียนท่าปลาประชาอุทิศ</h3>
              <p className="text-gray-500 font-semibold text-lg mb-6">Web Developer</p>

              {/* 🖼️ ช่องใส่รูปภาพ: รูปแบบ Carousel */}
              <div className="w-full h-56 md:h-80 bg-gray-100 rounded-3xl overflow-hidden relative mb-8 shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                
                <AnimatePresence custom={direction} mode="popLayout">
                  <motion.div
                    key={currentExp2Image}
                    custom={direction}
                    variants={slideVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute inset-0 w-full h-full"
                  >
                    <Image 
                      src={exp2Images[currentExp2Image]} 
                      alt={`Student Project Slide ${currentExp2Image + 1}`} 
                      fill 
                      sizes="(max-width: 768px) 100vw, 800px"
                      className="object-cover" 
                    />
                  </motion.div>
                </AnimatePresence>

                {/* ⬅️ ปุ่มลูกศรซ้าย */}
                <button 
                  onClick={prevSlide}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-sm text-white rounded-full flex items-center justify-center z-20 transition-all opacity-0 group-hover:opacity-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>

                {/* ➡️ ปุ่มลูกศรขวา */}
                <button 
                  onClick={nextSlide}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-sm text-white rounded-full flex items-center justify-center z-20 transition-all opacity-0 group-hover:opacity-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>

                {/* จุดไข่ปลา (Indicators) แบบกดได้ */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
                  {exp2Images.map((_, index) => (
                    <button 
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`h-2 rounded-full transition-all duration-300 shadow-sm ${
                        index === currentExp2Image ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white/80"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="text-gray-600 font-light leading-relaxed space-y-4">
                <p>
                  ช่วงที่ฉันเป็นนักศึกษาปีที่ 3 ฉันได้รับโอกาสจากท่านผู้อำนวยการโรงเรียนท่าปลาประชาอุทิศ ให้พัฒนาระบบสารสนเทศการเยี่ยมบ้านสำหรับบริหารจัดการพฤติกรรมนักเรียน กรณีศึกษาโรงเรียนท่าปลาประชาอุทิศ ซึ่งเป็นระบบที่ช่วยให้ครูสามารถจัดการข้อมูลการเยี่ยมบ้านนักเรียนได้อย่างมีประสิทธิภาพ โดยมีรายละเอียดการทำงานดังนี้:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-500 marker:text-gray-400">
                  <li>วิเคราะห์และออกแบบฟีเจอร์ต่างๆ ของระบบ</li>
                  <li>พัฒนาระบบสารสนเทศงานเยี่ยมบ้าน ด้วย Laravel Framework</li>
                  <li>ออกแบบฐานข้อมูล MySQL เพื่อรองรับการทำงานของระบบ</li>
                  <li>พัฒนาระบบการนำทางไปยังบ้านนักเรียนอย่างถูกต้องด้วย Google Maps API</li>
                  <li>พัฒนาระบบการวางแผนเพิ่มจุดแวะต่างๆ ในการเยี่ยมบ้านนักเรียน</li>
                  <li>ออกรายงานการเยี่ยมบ้านนักเรียนเป็นรายงานสรุปผลในรูปแบบต่างๆ เช่น PDF, Excel, Dashboard</li>
                </ul>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}