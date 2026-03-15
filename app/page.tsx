import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Works from "../components/Works";
import Education from "../components/Education"; // ดึงไฟล์มาใช้
import Experience from "../components/Experience";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-black selection:text-white bg-white">
      <Navbar />
      <Hero />
      <Education /> 
      <Experience />
      <Works />
      <Contact />
      
      <footer className="py-8 text-center text-sm text-gray-500 bg-black">
        <p>© 2026 NewZONE. All rights reserved.</p>
      </footer>
    </main>
  );
}