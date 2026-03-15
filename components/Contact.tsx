"use client";
import { motion, Variants } from "framer-motion";
export default function Contact() {
  // แอนิเมชันสำหรับกล่องคอนเทนต์
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  // แอนิเมชันสำหรับแต่ละไอเทมให้ลอยขึ้นมา
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="relative py-32 md:py-40 px-4 sm:px-6 bg-black text-center overflow-hidden">
      
      {/* เอฟเฟกต์แสงเรืองรอง (Glow) พื้นหลัง ให้ดูมีมิติ ไม่ดำมืดจนเกินไป */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-sky-900/20 blur-[100px] md:blur-[120px] rounded-full pointer-events-none"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <motion.h2 
          variants={itemVariants} 
          className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6"
        >
          Let's work <br className="hidden md:block" /> together.
        </motion.h2>
        
        <motion.p 
          variants={itemVariants} 
          className="text-lg md:text-xl text-gray-400 font-light mb-12 max-w-2xl mx-auto px-2"
        >
          พร้อมที่จะสร้างสรรค์โปรเจกต์ต่อไปด้วยกันหรือยัง? <br className="hidden sm:block" />
          ติดต่อผมได้เลยผ่านช่องทางด้านล่างนี้ครับ
        </motion.p>
        
        {/* กลุ่มปุ่มติดต่อ (จัดเรียงเป็นแนวตั้งบนมือถือ และแนวนอนบนจอคอม) */}
        <motion.div 
          variants={itemVariants} 
          className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 w-full max-w-3xl mx-auto px-4"
        >
          
          <a 
            href="mailto:newaekkaratzone@gmail.com" 
            className="group flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-white text-black rounded-full text-base font-semibold hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            {/* ไอคอน Email */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            Send an Email
          </a>

          <a 
            href="https://www.facebook.com/aekkarat.jaichana.5/" // 👈 เปลี่ยนเป็นลิงก์ Facebook ของคุณ
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-zinc-900 border border-zinc-800 text-white rounded-full text-base font-medium hover:bg-zinc-800 hover:border-zinc-700 hover:scale-105 transition-all duration-300"
          >
            <svg className="w-5 h-5 text-sky-500 group-hover:text-sky-400 transition-colors" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>
            Facebook
          </a>

          <a 
            href="tel:0842180609" // 👈 เปลี่ยนเป็นเบอร์โทรของคุณ (ไม่ต้องใส่ขีด)
            className="group flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 bg-zinc-900 border border-zinc-800 text-white rounded-full text-base font-medium hover:bg-zinc-800 hover:border-zinc-700 hover:scale-105 transition-all duration-300"
          >
            {/* ไอคอน โทรศัพท์ */}
            <svg className="w-5 h-5 text-green-500 group-hover:text-green-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            080-XXX-XXXX {/* 👈 เปลี่ยนเป็นเบอร์โทรของคุณให้แสดงผลบนหน้าจอ */}
          </a>

        </motion.div>
      </motion.div>
    </section>
  );
}