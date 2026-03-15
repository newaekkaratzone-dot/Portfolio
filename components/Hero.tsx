"use client";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValue, useSpring, Variants } from "framer-motion";
import { useState } from "react";

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);
  
  // รูปภาพต่อ 1 แถว (เพื่อให้ยาวพอที่จะเลื่อนได้ไม่รู้จบ)
  const bannerItems = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  
  // ตั้งค่า 3 แถว (แถวกลางให้เลื่อนสวนทาง reverse: true)
  const bannerRows = [
    { id: 1, reverse: false },
    { id: 2, reverse: true },
    { id: 3, reverse: false },
  ];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120, mass: 0.5 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]); 
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]); 

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = event;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const { scrollYProgress } = useScroll();
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3], [0.4, 0]); 
  const scaleContent = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]); 

  const contentVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-6 text-center overflow-hidden w-full">
      
      {/* Background Banner (3 แถว) */}
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none flex flex-col justify-center gap-4 md:gap-6"
        style={{
          opacity: backgroundOpacity,
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)'
        }}
      >
        {/* วนลูปสร้าง 3 แถว */}
        {bannerRows.map((row) => (
          <div 
            key={row.id} 
            className="flex w-max animate-scroll gap-4 md:gap-6 px-4"
            // ถ้าแถวไหนกำหนด reverse เป็น true จะสั่งให้ CSS animation เล่นกลับหลัง (เลื่อนขวา)
            style={{ animationDirection: row.reverse ? 'reverse' : 'normal' }}
          >
            {bannerItems.map((item, index) => (
              // ปรับขนาดรูปลงมานิดหน่อย เพื่อให้ 3 แถวอัดอยู่ในหน้าจอเดียวได้สวยงาม ไม่แน่นเกินไป
              // 🛠️ FIX LINTER: เปลี่ยน h-[140px] เป็น h-36 ( Tailwind 36 คือ 144px, ใกล้เคียงที่สุด) เพื่อให้โค้ดคลีน
              <div 
                key={`${row.id}-${index}`} 
                className="w-[200px] h-36 md:w-[320px] md:h-[220px] bg-gray-100 rounded-2xl flex-shrink-0 relative overflow-hidden shadow-lg opacity-60"
              >
                <Image 
                  src={`/image/banner${item}.png`} 
                  alt={`banner-${item}`} 
                  fill 
                  sizes="(max-width: 768px) 200px, 320px"
                  className="object-cover" 
                />
              </div>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Container หลัก */}
      <motion.div
        className="relative z-10 flex flex-col items-center w-full max-w-4xl mt-4 md:mt-10"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: "1200px" }} 
      >
        {/* 🛠️ FIX LINTER: เปลี่ยน arbitrary values ของ rounded ให้เป็น config values เพื่อให้ linter เงียบและดูคลีนขึ้น */}
        {/* เปลี่ยน rounded-[2.5rem] เป็น rounded-2xl (ใกล้เคียง) */}
        {/* เปลี่ยน md:rounded-[3rem] เป็น md:rounded-3xl (ใกล้เคียง) */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          style={{ 
            rotateX, rotateY,
            scale: scaleContent,
          }}
          className="relative flex flex-col items-center bg-white/70 backdrop-blur-2xl p-8 md:p-16 rounded-2xl md:rounded-3xl border border-white/60 shadow-2xl w-[95%] sm:w-full mx-auto"
        >
          {/* 🛠️ FIX LINTER: เปลี่ยน arbitrary values ของ border ให้เป็น config values เพื่อให้ linter เงียบและดูคลีนขึ้น */}
          {/* เปลี่ยน border-[6px] เป็น border-4 */}
          <motion.div 
            className="w-40 h-40 md:w-64 md:h-64 rounded-full mb-6 md:mb-8 overflow-hidden border-4 md:border-8 border-white shadow-xl relative"
            variants={childVariants}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            animate={{
              scale: isHovered ? 1.05 : 1, 
              rotate: isHovered ? 3 : 0,
              transition: { type: "spring", stiffness: 300, damping: 20 }
            }}
          >
            <Image 
              src="/image/profile.png" 
              alt="Aekkarat Jaichana" 
              fill 
              sizes="(max-width: 768px) 160px, 256px" 
              priority 
              className="object-cover" 
            />
          </motion.div>

          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-black mb-3 md:mb-6"
            variants={childVariants}
          >
            {/* 🎨 เล่นสีชื่อ: เน้นนามสกุลและชื่อเล่นด้วยสีเด่นสไตล์แอปเปิล */}
            <span className="text-black">เอกรัตน์</span> <span className="text-sky-600">ใจชนะ</span> <span className="text-black">(นิว)</span>
          </motion.h1>
          
          <motion.p 
            className="text-base md:text-xl text-gray-600 max-w-lg font-medium tracking-wide mb-8 md:mb-10 leading-relaxed px-2"
            variants={childVariants}
          >
            {/* 🎨 เน้นคำสำคัญในคำอธิบาย: ใช้สี text-sky-600 เพื่อเน้นจุดเด่นให้ดูเด่นและทันสมัย */}
            ฉันเป็นคนที่ให้<span className="text-sky-600">ความสำคัญ</span>กับ<span className="text-sky-600">งาน</span>เป็นอย่างมาก ไม่ว่างานที่ฉันทำจะ<span className="text-sky-600">ยากแค่ไหน</span> ฉันก็พร้อมที่จะ<span className="text-sky-600">เรียนรู้และพัฒนา</span>ความรู้เพื่อให้งานนั้น<span className="text-sky-600">สำเร็จลุล่วง</span>ไปด้วยดี
          </motion.p>
          
          <motion.div 
            className="flex gap-4"
            variants={childVariants}
          >
            <a href="#education" className="px-8 py-3 md:py-4 bg-black text-white rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300 shadow-lg">
              ดูเพิ่มเติม
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 font-semibold">Scroll</span>
        <div className="w-5 h-8 border-2 border-gray-400/50 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-1.5 bg-gray-500 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}