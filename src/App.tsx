/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { downloadResumePdf } from './utils/generateResumePdf';

export default function App() {
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  const handleDownloadPdf = () => {
    downloadResumePdf();
    setPdfDownloaded(true);
    window.setTimeout(() => {
      setPdfDownloaded(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onDownloadPdf={handleDownloadPdf} />
      <main>
        <HeroSection
          onDownloadPdf={handleDownloadPdf}
          pdfDownloaded={pdfDownloaded}
        />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <AchievementsSection />
        <ContactSection
          onDownloadPdf={handleDownloadPdf}
          pdfDownloaded={pdfDownloaded}
        />
      </main>
      <Footer />
    </div>
  );
}
