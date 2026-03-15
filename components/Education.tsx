"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-32 px-4 sm:px-6 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">การศึกษา <span className="text-sky-600">(Education)</span></h2>
          <p className="text-lg text-gray-500 font-light max-w-2xl mx-auto px-4">
            เส้นทางการเรียนรู้และการพัฒนาทักษะ เพื่อก้าวสู่การเป็นนักพัฒนามืออาชีพ
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="group relative bg-zinc-50 rounded-[2.5rem] p-4 md:p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row gap-8 md:gap-12 items-center"
        >
          
          <div className="w-full md:w-5/12 h-[280px] md:h-[400px] relative rounded-[2rem] overflow-hidden shadow-sm">
            <motion.div
              className="w-full h-full"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Image 
                src="/image/education.jpg" 
                alt="My Education Journey" 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
            
            <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-white/50">
              <span className="text-xs font-bold text-black tracking-widest uppercase">Present</span>
            </div>
          </div>

          <div className="w-full md:w-7/12 flex flex-col justify-center px-2 md:px-0 pb-4 md:pb-0">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <h3 className="text-2xl md:text-2xl font-bold text-black mb-3 leading-tight">
                คณะวิทยาสตร์และเทคโนโลยี <span className="text-sky-600">สาขาวิทยาการคอมพิวเตอร์</span>
              </h3>
              <h4 className="text-xl text-gray-600 font-medium mb-6">
                มหาวิทยาลัยราชภัฏอุตรดิตถ์ — กำลังศึกษาอยู่
              </h4>
              
              <p className="text-gray-500 font-light leading-relaxed mb-8 text-lg">
                ผมเป็นนักศึกษาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี 
ในระหว่างการศึกษาผมได้รับความรู้มากมายทั้งในด้านทฤษฎีและปฏิบัติ ผมได้เรียนรู้เกี่ยวกับโครงสร้างข้อมูล อัลกอริทึม การเขียนโปรแกรมเชิงวัตถุ การจัดการฐานข้อมูล และการพัฒนาเว็บแอปพลิเคชันด้วย Framework ต่าง ๆ นอกจากนี้ผมยังมีโอกาสได้ทำโปรเจกต์จริงและเข้าร่วมการแข่งขันต่างๆ ซึ่งช่วยให้ผมสามารถนำความรู้ที่เรียนมาไปใช้แก้ปัญหาและพัฒนาทักษะของตัวเองได้อย่างต่อเนื่อง
              </p>

              <div className="flex flex-wrap gap-3">
                {['Django', 'Laravel', 'Next.js', 'React', 'Node.js', 'MySQL', ].map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-xl shadow-sm hover:border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}