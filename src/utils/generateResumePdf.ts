import { jsPDF } from 'jspdf';
import { RESUME_PROFILE, TECHNICAL_SKILLS } from '../data/resumeData';

export function downloadResumePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 20;

  // Top accent rule
  doc.setFillColor(29, 78, 216);
  doc.rect(margin, 12, contentWidth, 1.2, 'F');

  // Name & Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(15, 23, 42);
  doc.text(RESUME_PROFILE.name, margin, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(29, 78, 216);
  doc.text(RESUME_PROFILE.title, margin, y);
  y += 7;

  // Contact line
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Mobile: ${RESUME_PROFILE.contact.mobile}   |   Email: ${RESUME_PROFILE.contact.email}`,
    margin,
    y
  );
  y += 6;

  // Divider
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageWidth - margin, y);
  y += 9;

  const addSectionHeading = (label: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(29, 78, 216);
    doc.text(label.toUpperCase(), margin, y);
    y += 2.5;
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;
  };

  // Career Objective
  addSectionHeading('Career Objective');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  const objectiveLines = doc.splitTextToSize(
    RESUME_PROFILE.careerObjective,
    contentWidth
  );
  doc.text(objectiveLines, margin, y);
  y += objectiveLines.length * 5.2 + 6;

  // Education
  addSectionHeading('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(RESUME_PROFILE.education.degree, margin, y);
  y += 5.2;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  doc.text(RESUME_PROFILE.education.college, margin, y);
  y += 5;
  doc.setTextColor(71, 85, 105);
  doc.text(`Status: ${RESUME_PROFILE.education.status}`, margin, y);
  y += 9;

  // Technical Skills
  addSectionHeading('Technical Skills');
  TECHNICAL_SKILLS.forEach((skill) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${skill.name}`, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text(` — ${skill.tagline}`, margin + doc.getTextWidth(skill.name), y);
    y += 4.8;

    const descLines = doc.splitTextToSize(skill.description, contentWidth);
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    doc.text(descLines, margin, y);
    y += descLines.length * 4.6 + 4;
  });
  y += 2;

  // Projects
  addSectionHeading('Projects & Exploration');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  const projectLines = doc.splitTextToSize(
    RESUME_PROFILE.projectsStatement,
    contentWidth
  );
  doc.text(projectLines, margin, y);
  y += projectLines.length * 5.2 + 6;

  // Personal Strengths
  addSectionHeading('Personal Strengths');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  RESUME_PROFILE.strengths.forEach((strength) => {
    doc.text(`•  ${strength}`, margin + 2, y);
    y += 5.5;
  });
  y += 4;

  // Languages Known
  addSectionHeading('Languages Known');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text(RESUME_PROFILE.languages.join('  ·  '), margin, y);

  doc.save('Jeya_Sheela_S_Internship_Resume.pdf');
}
