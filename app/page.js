'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Clients from '../components/Clients';
import AccredianEdge from '../components/AccredianEdge';
import CourseSegmentation from '../components/CourseSegmentation';
import CAT from '../components/CAT';
import HowItWorks from '../components/HowItWorks';
import FAQs from '../components/FAQs';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import LeadModal from '../components/LeadModal';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="bg-white">
      <Navbar />
      <Hero onEnquire={() => setIsModalOpen(true)} />
      <Stats />
      <Clients />
      <AccredianEdge />
      <CourseSegmentation />
      <CAT />
      <HowItWorks />
      <FAQs onEnquire={() => setIsModalOpen(true)} />
      <Testimonials />
      <CTA />
      <Footer onEnquire={() => setIsModalOpen(true)} />
      <LeadModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
