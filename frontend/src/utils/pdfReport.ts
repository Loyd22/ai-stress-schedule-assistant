import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import type { ScheduleAnalysisResponse } from "../types/schedule";

const groupMembers = [
  "Viray, John Loyd",
  "Herrera, Angelica",
  "Ambayan, Rachelle Ann",
  "Escobarte, Mark Neo",
  "Mojica, Mhace Gwyneth",
  "Mendoza, Enzo Charles",
];

function addWrappedText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight = 7
) {
  const lines = doc.splitTextToSize(text || "No data available.", maxWidth);
  doc.text(lines, x, y);

  return y + lines.length * lineHeight;
}

function ensurePageSpace(doc: jsPDF, y: number, neededSpace = 30) {
  if (y + neededSpace > 280) {
    doc.addPage();
    return 20;
  }

  return y;
}

function buildStudyPlan(result: ScheduleAnalysisResponse) {
  const suggestions = result.stress_result.suggestions;

  if (suggestions.length > 0) {
    return suggestions.map((suggestion, index) => `${index + 1}. ${suggestion}`);
  }

  if (result.stress_result.stress_level === "High") {
    return [
      "1. Review the heaviest class days and prepare materials one day earlier.",
      "2. Add short recovery breaks between long study blocks.",
      "3. Prioritize difficult subjects before lower-energy hours.",
    ];
  }

  if (result.stress_result.stress_level === "Moderate") {
    return [
      "1. Keep a weekly review schedule for difficult subjects.",
      "2. Use breaks between classes for light review instead of heavy study.",
      "3. Reserve one longer study block for assignments or exams.",
    ];
  }

  return [
    "1. Maintain the current schedule rhythm.",
    "2. Use short daily review sessions to avoid cramming.",
    "3. Keep rest time protected so the schedule stays manageable.",
  ];
}

export function generateScheduleReportPDF(
  result: ScheduleAnalysisResponse
): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  doc.setFillColor(2, 6, 23);
  doc.rect(0, 0, pageWidth, 34, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("AI Stress-Aware Schedule Assistant", margin, 15);

  doc.setFontSize(11);
  doc.setTextColor(45, 212, 191);
  doc.text("GROUP 9 - STARSBUCK", margin, 25);

  let y = 44;

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Development Team", margin, y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  y += 7;
  groupMembers.forEach((member) => {
    doc.text(`- ${member}`, margin, y);
    y += 6;
  });

  y += 5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Clean Schedule Table", margin, y);

  autoTable(doc, {
    startY: y + 5,
    head: [["Day", "Start", "End", "Subject", "Room"]],
    body: result.schedule.map((item) => [
      item.day || "N/A",
      item.start_time || "N/A",
      item.end_time || "N/A",
      item.subject || "N/A",
      item.room || "N/A",
    ]),
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
    },
    alternateRowStyles: {
      fillColor: [241, 245, 249],
    },
  });

  y = (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable
    ?.finalY ?? y + 20;
  y += 12;

  y = ensurePageSpace(doc, y);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Stress Analysis", margin, y);

  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Stress Level: ${result.stress_result.stress_level}`, margin, y);

  y += 10;
  y = ensurePageSpace(doc, y);
  doc.setFont("helvetica", "bold");
  doc.text("Detected Issues", margin, y);

  y += 7;
  doc.setFont("helvetica", "normal");
  const issues =
    result.stress_result.issues.length > 0
      ? result.stress_result.issues
      : ["No major stress issues detected."];

  issues.forEach((issue) => {
    y = ensurePageSpace(doc, y);
    y = addWrappedText(doc, `- ${issue}`, margin, y, contentWidth);
  });

  y += 4;
  y = ensurePageSpace(doc, y);
  doc.setFont("helvetica", "bold");
  doc.text("AI Recommendations / Suggestions", margin, y);

  y += 7;
  doc.setFont("helvetica", "normal");
  const suggestions =
    result.stress_result.suggestions.length > 0
      ? result.stress_result.suggestions
      : ["Your schedule looks manageable. Keep a consistent study routine."];

  suggestions.forEach((suggestion) => {
    y = ensurePageSpace(doc, y);
    y = addWrappedText(doc, `- ${suggestion}`, margin, y, contentWidth);
  });

  y += 4;
  y = ensurePageSpace(doc, y, 45);
  doc.setFont("helvetica", "bold");
  doc.text("AI Explanation", margin, y);

  y += 7;
  doc.setFont("helvetica", "normal");
  y = addWrappedText(doc, result.ai_explanation, margin, y, contentWidth);

  y += 8;
  y = ensurePageSpace(doc, y);
  doc.setFont("helvetica", "bold");
  doc.text("Study Plan", margin, y);

  y += 7;
  doc.setFont("helvetica", "normal");
  buildStudyPlan(result).forEach((step) => {
    y = ensurePageSpace(doc, y);
    y = addWrappedText(doc, step, margin, y, contentWidth);
  });

  doc.save("ai-stress-schedule-report.pdf");
}
