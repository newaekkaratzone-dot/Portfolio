"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Works() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // 🛠️ ข้อมูลผลงานและเกียรติบัตร
  const certificates = [
    {
      id: 1,
      title: "รางวัลระดับดีเด่นอันดับที่ 1 แทร็ก Information Technology",
      description: "งานประชุมวิชาการระดับชาติ AUCC2026 จากผลงาน 'ระบบตรวจจับอัจฉริยะด้วยกล้องวงจรปิด'",
      imageSrc: "/image/cert1.png", 
      span: "md:col-span-2", 
      imageFit: "object-contain bg-zinc-100", // รูปแนวนอนหรือแนวตั้ง ก็จะแสดงเต็มใบ
    },
    {
      id: 2,
      title: "รางวัลการนำเสนอระดับ Excellent AUCC2026",
      description: "นอกจากฉันจะได้รับรางวัลระดับดีเด่นอันดับที่ 1 ในแทร็ก Information Technology แล้ว ฉันยังได้รับรางวัลการนำเสนอระดับ Excellent จากผลงานเดียวกันนี้อีกด้วย ซึ่งเป็นการยืนยันถึงความสามารถในการสื่อสารและนำเสนอผลงานวิจัยอย่างมีประสิทธิภาพ",
      imageSrc: "/image/cert2.png",
      span: "md:col-span-1",
      // ✨ เปลี่ยนเป็น object-contain เพื่อรองรับรูปแนวตั้ง ให้แสดงผลเต็มรูปในกรอบแนวนอน
      imageFit: "object-contain bg-zinc-100", 
    },
    {
      id: 3,
      title: "ใบรับรองการฝึกประสบการณ์วิชาชีพ บริษัทรักษาความปลอดภัย กัทส์ อินเวสติชั่น จำกัด",
      description: "ฉันได้รับใบรับรองการฝึกประสบการณ์วิชาชีพจากบริษัทรักษาความปลอดภัย กัทส์ อินเวสติชั่น จำกัด ซึ่งเป็นการยืนยันว่าฉันได้ผ่านการฝึกงานและได้รับประสบการณ์จริงในสภาพแวดล้อมการทำงานที่เกี่ยวข้องกับความปลอดภัยและการบริหารจัดการความเสี่ยง โดยฉันได้เรียนรู้ทักษะและความรู้ที่สำคัญในการปฏิบัติงานในอุตสาหกรรมนี้อย่างมีประสิทธิภาพ",
      imageSrc: "/image/cert5.png",
      span: "md:col-span-1",
      imageFit: "object-contain bg-zinc-100",
    },
    {
      id: 4,
      title: "รางวัลการนำเสนอระดับ Excellent AUCC2025",
      description: "ฉันได้รับรางวัลการนำเสนอระดับ Excellent จากผลงานวิจัยเรื่อง 'ระบบสารสนเทศการเยี่ยมบ้านสำหรับบริหารจัดการพฤติกรรมนักเรียน กรณีศึกษาโรงเรียนท่าปลาประชาอุทิศ' ในงานประชุมวิชาการระดับชาติ AUCC2025 ซึ่งเป็นการยืนยันถึงความสามารถในการสื่อสารและนำเสนอผลงานวิจัยอย่างมีประสิทธิภาพ",
      imageSrc: "/image/cert4.png",
      span: "md:col-span-1",
      imageFit: "object-contain bg-zinc-100",
    },
    {
      id: 5,
      title: "การทดสอบสมรรถนะด้านดิจิทัล",
      description: "ฉันได้ผ่านการทดสอบสมรรถนะด้านดิจิทัล ซึ่งเป็นการประเมินความรู้และทักษะด้านเทคโนโลยีสารสนเทศและการสื่อสาร ที่จำเป็นสำหรับการทำงานในยุคดิจิทัล โดยฉันสามารถแสดงให้เห็นถึงความเข้าใจในเรื่องของการใช้เครื่องมือดิจิทัล การจัดการข้อมูล และความปลอดภัยทางไซเบอร์ได้อย่างมีประสิทธิภาพ",
      imageSrc: "/image/cert3.png",
      span: "md:col-span-1",
      imageFit: "object-contain bg-zinc-100",
    }
  ];

  return (
    <section id="works" className="py-32 px-4 sm:px-6 bg-zinc-50 relative">
      <div className="max-w-5xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">ผลงานและเกียรติบัตร <span className="text-sky-600">(Certificates)</span></h2>
          <p className="text-lg md:text-xl text-gray-500 font-light">
            ความภาคภูมิใจและผลงานที่ผ่านการลงมือทำจริง <br className="hidden md:block"/>
            <span className="text-sm text-sky-600 font-medium mt-2 inline-block">*(คลิกที่รูปภาพเพื่อขยายดูรายละเอียด)*</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert, index) => (
            <motion.div 
              key={cert.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`group flex flex-col bg-white rounded-3xl p-6 md:p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 ${cert.span}`}
            >
              <div 
                // 💡 พื้นหลังของกรอบจะถูกกำหนดโดย bg-zinc-100 ทำให้รูปแนวตั้งมีขอบซ้ายขวาที่กลืนไปกับกรอบอย่างสวยงาม
                className={`w-full h-64 md:h-80 rounded-2xl mb-6 relative overflow-hidden cursor-zoom-in shadow-sm group-hover:shadow-md transition-shadow ${
                  cert.imageFit.includes("bg-zinc-100") ? "bg-zinc-100" : "bg-gray-100"
                }`}
                onClick={() => setSelectedImage(cert.imageSrc)}
              >
                <Image 
                  src={cert.imageSrc} 
                  alt={cert.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 800px"
                  // 💡 object-contain จะบีบรูปแนวตั้งให้สูงพอดีกรอบ โดยไม่ตัดส่วนไหนทิ้ง
                  className={`${cert.imageFit.replace(" bg-zinc-100", "")} group-hover:scale-105 transition-transform duration-700`} 
                />
                
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-white/90 backdrop-blur text-black text-sm font-semibold px-4 py-2 rounded-full shadow-lg">
                    คลิกเพื่อขยาย
                  </span>
                </div>
              </div>

              <div className="mt-auto">
                <h3 className="text-xl md:text-2xl font-bold text-black mb-3 leading-tight">{cert.title}</h3>
                <p className="text-gray-500 font-light leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedImage(null)} 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 md:p-10 cursor-zoom-out"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors z-[110]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()} 
              className="relative w-full max-w-5xl h-[70vh] md:h-[85vh] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* ส่วน Modal นี้ก็ใช้ object-contain อยู่แล้ว ทำให้เวลาซูมรูปแนวตั้ง ก็จะแสดงเต็มจอพอดีครับ */}
              <Image 
                src={selectedImage} 
                alt="Expanded Certificate" 
                fill 
                sizes="100vw"
                className="object-contain" 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}