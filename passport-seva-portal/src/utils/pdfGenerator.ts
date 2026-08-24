import { jsPDF } from 'jspdf';
import { PassportApplication } from '../types';
import { generateIndianPassportMRZ } from './mrzGenerator';
import { EMBLEM_LOGO_BASE64 } from '../data/emblemLogo';

/**
 * Draws a clean vector Ashoka Lion Capital emblem using jsPDF geometric primitives
 */
function drawVectorLionEmblem(doc: jsPDF, cx: number, cy: number, scale: number = 1, color = [212, 175, 55]) {
  doc.setFillColor(color[0], color[1], color[2]);
  doc.setDrawColor(color[0], color[1], color[2]);
  doc.setLineWidth(0.3 * scale);

  // Abacus pedestal base
  doc.roundedRect(cx - 11 * scale, cy + 6 * scale, 22 * scale, 2.8 * scale, 0.6 * scale, 0.6 * scale, 'F');
  doc.rect(cx - 13 * scale, cy + 8.8 * scale, 26 * scale, 1.8 * scale, 'F');

  // Ashoka Chakra wheel in center of abacus
  doc.setFillColor(color[0], color[1], color[2]);
  doc.circle(cx, cy + 7.4 * scale, 2.2 * scale, 'S');
  doc.circle(cx, cy + 7.4 * scale, 0.6 * scale, 'F');

  // Flanking guardian symbols on abacus (horse left, bull right)
  doc.rect(cx - 8.5 * scale, cy + 6.6 * scale, 2.2 * scale, 1.5 * scale, 'F');
  doc.rect(cx + 6.3 * scale, cy + 6.6 * scale, 2.2 * scale, 1.5 * scale, 'F');

  // Central Lion Head & Mane
  doc.roundedRect(cx - 4.5 * scale, cy - 9 * scale, 9 * scale, 14 * scale, 2.5 * scale, 2.5 * scale, 'F');
  // Left Lion
  doc.roundedRect(cx - 10 * scale, cy - 6 * scale, 7 * scale, 11 * scale, 2 * scale, 2 * scale, 'F');
  // Right Lion
  doc.roundedRect(cx + 3 * scale, cy - 6 * scale, 7 * scale, 11 * scale, 2 * scale, 2 * scale, 'F');

  // Crest / Ears
  doc.circle(cx - 3.5 * scale, cy - 9 * scale, 1.2 * scale, 'F');
  doc.circle(cx + 3.5 * scale, cy - 9 * scale, 1.2 * scale, 'F');
  doc.circle(cx - 9 * scale, cy - 6 * scale, 1.1 * scale, 'F');
  doc.circle(cx + 9 * scale, cy - 6 * scale, 1.1 * scale, 'F');

  // Inverted Bell Lotus Base
  doc.triangle(
    cx - 8 * scale, cy + 10.6 * scale,
    cx + 8 * scale, cy + 10.6 * scale,
    cx, cy + 14 * scale,
    'F'
  );
}

/**
 * Draws the official e-Passport biometric chip symbol
 */
function drawEPassportChipSymbol(doc: jsPDF, cx: number, cy: number, w: number = 10, h: number = 6.5, goldColor = [212, 175, 55]) {
  doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
  doc.setLineWidth(0.4);
  doc.setFillColor(11, 29, 58);
  doc.rect(cx - w / 2, cy - h / 2, w, h, 'FD');

  // Inner circle
  doc.circle(cx, cy, 1.6, 'S');

  // Horizontal dividing line
  doc.line(cx - w / 2, cy, cx - 1.6, cy);
  doc.line(cx + 1.6, cy, cx + w / 2, cy);
}

export function generateSpecimenPassportPDF(app: PassportApplication): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const applicant = app.applicant;
  const family = app.family;
  const address = app.address;
  const passportNum = app.passportNumber || `Z${Math.floor(1000000 + Math.random() * 9000000)}`;

  const today = new Date();
  const issueDateStr = today.toISOString().split('T')[0];
  const expiryYear = today.getFullYear() + (app.validityType === '5_YEARS_MINOR' ? 5 : 10);
  const expiryDateStr = `${expiryYear}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const { line1, line2 } = generateIndianPassportMRZ({
    surname: applicant.surname,
    givenNames: applicant.givenName,
    passportNumber: passportNum,
    dob: applicant.dob,
    gender: applicant.gender,
    issueDate: issueDateStr,
    expiryDate: expiryDateStr,
    fileNumber: app.fileNumber,
  });

  // PAGE 1: FULL PASSPORT BOOKLET PRESENTATION
  // Background canvas
  doc.setFillColor(243, 245, 249);
  doc.rect(0, 0, 210, 297, 'F');

  // Top National Header Banner
  doc.setFillColor(11, 37, 69); // MEA Navy Blue
  doc.rect(15, 10, 180, 16, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('PASSPORT SEVA - MINISTRY OF EXTERNAL AFFAIRS, GOVERNMENT OF INDIA', 105, 17, { align: 'center' });
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(220, 230, 245);
  doc.text('OFFICIAL SPECIMEN BIOMETRIC E-PASSPORT BOOKLET (ICAO DOC 9303 COMPLIANT)', 105, 22.5, { align: 'center' });

  // -------------------------------------------------------------
  // LEFT: PASSPORT COVER (TOP SPREAD)
  // -------------------------------------------------------------
  const coverX = 18;
  const coverY = 32;
  const coverW = 82;
  const coverH = 120;

  // Navy Blue leather finish
  doc.setFillColor(11, 29, 58);
  doc.roundedRect(coverX, coverY, coverW, coverH, 4, 4, 'F');

  // Golden outer and inner borders
  doc.setDrawColor(212, 175, 55); // Gold foil tone
  doc.setLineWidth(0.8);
  doc.roundedRect(coverX + 3, coverY + 3, coverW - 6, coverH - 6, 2.5, 2.5, 'D');

  doc.setLineWidth(0.3);
  doc.roundedRect(coverX + 4.5, coverY + 4.5, coverW - 9, coverH - 9, 1.5, 1.5, 'D');

  // Top Cover Text in Gold
  doc.setTextColor(212, 175, 55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('BHARAT GANARAJYA', coverX + coverW / 2, coverY + 16, { align: 'center' });
  doc.setFontSize(9.5);
  doc.text('REPUBLIC OF INDIA', coverX + coverW / 2, coverY + 22, { align: 'center' });

  // Official Ashoka Lion Capital Emblem in Gold
  try {
    const emblemW = 28;
    const emblemH = 28;
    doc.addImage(EMBLEM_LOGO_BASE64, 'PNG', coverX + (coverW - emblemW) / 2, coverY + 34, emblemW, emblemH);
  } catch {
    drawVectorLionEmblem(doc, coverX + coverW / 2, coverY + 48, 1.2, [212, 175, 55]);
  }

  doc.setTextColor(212, 175, 55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.text('SATYAMEVA JAYATE', coverX + coverW / 2, coverY + 68, { align: 'center' });

  // Passport Title
  doc.setFontSize(10.5);
  doc.text('PASSPORT', coverX + coverW / 2, coverY + 86, { align: 'center' });
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.text('BIOMETRIC E-PASSPORT', coverX + coverW / 2, coverY + 92, { align: 'center' });

  // Biometric Chip Icon in Gold
  drawEPassportChipSymbol(doc, coverX + coverW / 2, coverY + 104, 12, 7, [212, 175, 55]);

  // -------------------------------------------------------------
  // RIGHT: INSIDE COVER & PREAMBLE (PAGE 1)
  // -------------------------------------------------------------
  const insideX = 110;
  const insideY = 32;
  const insideW = 82;
  const insideH = 120;

  doc.setFillColor(253, 252, 247); // Ivory parchment tone
  doc.roundedRect(insideX, insideY, insideW, insideH, 4, 4, 'F');
  doc.setDrawColor(190, 205, 215);
  doc.setLineWidth(0.4);
  doc.roundedRect(insideX, insideY, insideW, insideH, 4, 4, 'D');

  // Small crest on inside cover
  drawVectorLionEmblem(doc, insideX + insideW / 2, insideY + 18, 0.7, [11, 37, 69]);

  doc.setTextColor(11, 37, 69);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('GOVERNMENT OF INDIA', insideX + insideW / 2, insideY + 34, { align: 'center' });
  doc.setFontSize(6.5);
  doc.text('MINISTRY OF EXTERNAL AFFAIRS', insideX + insideW / 2, insideY + 38.5, { align: 'center' });

  // Official Indian Passport Preamble Text
  doc.setFont('times', 'italic');
  doc.setFontSize(6.2);
  doc.setTextColor(40, 50, 65);
  const preamble =
    'These are to request and require in the Name of the President of the Republic of India all those whom it may concern to allow the bearer to pass freely without let or hindrance, and to afford him or her every assistance and protection of which he or she may stand in need.';
  const preambleLines = doc.splitTextToSize(preamble, insideW - 14);
  doc.text(preambleLines, insideX + 7, insideY + 48, { align: 'justify', maxWidth: insideW - 14 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6);
  doc.setTextColor(11, 37, 69);
  doc.text('BY ORDER OF THE PRESIDENT OF INDIA', insideX + insideW / 2, insideY + 76, { align: 'center' });

  // Security Seal & Specimen stamp
  doc.setDrawColor(220, 53, 69);
  doc.setFillColor(254, 242, 242);
  doc.roundedRect(insideX + 8, insideY + 84, insideW - 16, 26, 2, 2, 'FD');

  doc.setTextColor(220, 53, 69);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('OFFICIAL DEMONSTRATION SPECIMEN', insideX + insideW / 2, insideY + 91, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(5.8);
  doc.text(`Application ARN: ${app.id}`, insideX + insideW / 2, insideY + 97, { align: 'center' });
  doc.text(`File Number: ${app.fileNumber}`, insideX + insideW / 2, insideY + 102, { align: 'center' });
  doc.text('Not valid for real international border passage.', insideX + insideW / 2, insideY + 106.5, { align: 'center' });

  // -------------------------------------------------------------
  // LOWER HALF: BIOMETRIC BIO-DATA SPREAD (PAGE 2 & PAGE 3)
  // -------------------------------------------------------------
  const bioX = 18;
  const bioY = 160;
  const bioW = 174;
  const bioH = 126;

  // Background security tone
  doc.setFillColor(253, 252, 247);
  doc.roundedRect(bioX, bioY, bioW, bioH, 3, 3, 'F');
  doc.setDrawColor(180, 195, 210);
  doc.setLineWidth(0.5);
  doc.roundedRect(bioX, bioY, bioW, bioH, 3, 3, 'D');

  // Header band on Biodata page
  doc.setFillColor(11, 37, 69);
  doc.rect(bioX, bioY, bioW, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('REPUBLIC OF INDIA / PASSPORT (P) - BIODATA & CITIZEN IDENTITY (PAGE 2 & 3)', bioX + bioW / 2, bioY + 5.5, { align: 'center' });

  // Metadata Row
  doc.setTextColor(11, 37, 69);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  doc.text('Type: P', bioX + 6, bioY + 13);
  doc.text('Country Code: IND', bioX + 32, bioY + 13);
  doc.setTextColor(217, 83, 30); // MEA Saffron accent
  doc.setFontSize(6.5);
  doc.text(`Passport No: ${passportNum}`, bioX + 75, bioY + 13);
  doc.setTextColor(11, 37, 69);
  doc.setFontSize(5.5);
  doc.text(`File No: ${app.fileNumber}`, bioX + 130, bioY + 13);

  // Photo Box
  const photoW = 24;
  const photoH = 30;
  const photoX = bioX + 6;
  const photoY = bioY + 17;

  if (app.documents.photoDataUrl && app.documents.photoDataUrl.startsWith('data:image')) {
    try {
      doc.addImage(app.documents.photoDataUrl, 'JPEG', photoX, photoY, photoW, photoH);
    } catch {
      doc.setFillColor(225, 230, 238);
      doc.rect(photoX, photoY, photoW, photoH, 'F');
    }
  } else {
    doc.setFillColor(228, 233, 242);
    doc.rect(photoX, photoY, photoW, photoH, 'F');
    doc.setDrawColor(180, 190, 205);
    doc.rect(photoX, photoY, photoW, photoH, 'D');
    doc.setTextColor(90, 105, 125);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.text('SPECIMEN', photoX + photoW / 2, photoY + photoH / 2 - 1, { align: 'center' });
    doc.setFontSize(5.5);
    doc.text('PHOTO', photoX + photoW / 2, photoY + photoH / 2 + 3, { align: 'center' });
  }

  // Specimen badge across photo
  doc.setDrawColor(220, 53, 69);
  doc.setFillColor(220, 53, 69);
  doc.rect(photoX, photoY + photoH - 4.5, photoW, 4.5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(4.8);
  doc.text('ICAO DOC 9303', photoX + photoW / 2, photoY + photoH - 1.5, { align: 'center' });

  // Applicant Bio Data Fields (Right of Photo)
  const colAX = bioX + 35;
  const colBX = bioX + 105;
  let bY = bioY + 19;

  const printBioRow = (lblA: string, valA: string, lblB: string, valB: string) => {
    doc.setTextColor(110, 120, 130);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(4.5);
    doc.text(lblA.toUpperCase(), colAX, bY);
    doc.text(lblB.toUpperCase(), colBX, bY);
    bY += 2.8;

    doc.setTextColor(15, 25, 40);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.8);
    doc.text(valA.toUpperCase(), colAX, bY);
    doc.text(valB.toUpperCase(), colBX, bY);
    bY += 4.2;
  };

  printBioRow('Surname', applicant.surname || '-', 'Nationality', 'INDIAN');
  printBioRow('Given Name(s)', applicant.givenName, 'Sex', applicant.gender === 'FEMALE' ? 'F' : applicant.gender === 'TRANSGENDER' ? 'T' : 'M');
  printBioRow('Date of Birth', applicant.dob, 'Place of Birth', `${applicant.placeOfBirth}, ${applicant.state}`);
  printBioRow('Place of Issue', app.appointment?.pskName ? app.appointment.pskName.split(' ')[0] : 'DELHI', 'Date of Issue', issueDateStr);
  printBioRow('Date of Expiry', expiryDateStr, 'Emigration Status', applicant.isEligibleNonECR ? 'NON-ECR' : 'ECR');

  // Signature Block
  const sigX = bioX + 6;
  const sigY = bioY + 50;
  doc.setTextColor(100, 110, 120);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(4.5);
  doc.text("Holder's Signature:", sigX, sigY);

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(200, 210, 220);
  doc.rect(sigX, sigY + 1.5, 24, 7, 'FD');

  if (app.documents.signatureDataUrl && app.documents.signatureDataUrl.startsWith('data:image')) {
    try {
      doc.addImage(app.documents.signatureDataUrl, 'PNG', sigX + 1, sigY + 2, 22, 6);
    } catch {
      doc.setFont('courier', 'bold');
      doc.setFontSize(5.5);
      doc.setTextColor(11, 37, 69);
      doc.text(`${applicant.givenName} ${applicant.surname}`.trim(), sigX + 2, sigY + 6);
    }
  } else {
    doc.setFont('courier', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(11, 37, 69);
    doc.text(`${applicant.givenName} ${applicant.surname}`.trim(), sigX + 2, sigY + 6);
  }

  // Address and Family summary row
  let aY = bioY + 64;
  doc.setDrawColor(215, 225, 235);
  doc.line(bioX + 6, aY - 2, bioX + bioW - 6, aY - 2);

  doc.setTextColor(110, 120, 130);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(4.5);
  doc.text("Father's Name:", bioX + 6, aY);
  doc.text("Mother's Name:", bioX + 60, aY);
  doc.text("Spouse's Name:", bioX + 115, aY);
  aY += 3;

  doc.setTextColor(15, 25, 40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  doc.text(`${family.fatherGivenName} ${family.fatherSurname}`.trim().toUpperCase() || 'N/A', bioX + 6, aY);
  doc.text(`${family.motherGivenName} ${family.motherSurname}`.trim().toUpperCase() || 'N/A', bioX + 60, aY);
  doc.text(family.spouseGivenName ? `${family.spouseGivenName} ${family.spouseSurname || ''}`.trim().toUpperCase() : 'NOT APPLICABLE', bioX + 115, aY);
  aY += 4.5;

  // Address
  doc.setTextColor(110, 120, 130);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(4.5);
  doc.text('Permanent Address:', bioX + 6, aY);
  aY += 3;

  doc.setTextColor(15, 25, 40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  const fullAddr = `${address.houseAndStreet}, ${address.villageTownCity}, PS: ${address.policeStation}, Dist: ${address.district}, ${address.state} - ${address.pinCode}`.toUpperCase();
  const splitAddr = doc.splitTextToSize(fullAddr, bioW - 14);
  doc.text(splitAddr, bioX + 6, aY);

  // Machine Readable Zone (MRZ) - Bottom 2 Lines in Crisp Courier
  const mrzY = bioY + bioH - 15;
  doc.setFillColor(232, 237, 245);
  doc.rect(bioX + 4, mrzY, bioW - 8, 11, 'F');
  doc.setDrawColor(190, 205, 220);
  doc.rect(bioX + 4, mrzY, bioW - 8, 11, 'D');

  doc.setFont('courier', 'bold');
  doc.setFontSize(6.2);
  doc.setTextColor(10, 20, 35);
  doc.text(line1, bioX + 7, mrzY + 4.2);
  doc.text(line2, bioX + 7, mrzY + 8.6);

  // Save the PDF
  doc.save(`Passport_Specimen_${applicant.givenName}_${passportNum}.pdf`);
}

export function generateAppointmentReceiptPDF(app: PassportApplication): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const applicant = app.applicant;
  const apt = app.appointment || {
    pskName: 'Passport Seva Kendra, Herald House, ITO, New Delhi',
    pskAddress: 'Herald House, 5A Bahadur Shah Zafar Marg, New Delhi 110002',
    date: '2026-09-02',
    timeSlot: '10:15 AM - 10:30 AM',
    reportingTime: '10:00 AM',
    batchNumber: 'DEL-A-204',
  };

  // Header Banner
  doc.setFillColor(11, 37, 69);
  doc.rect(10, 10, 190, 24, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('PASSPORT SEVA - MINISTRY OF EXTERNAL AFFAIRS', 105, 18, { align: 'center' });
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('ONLINE APPOINTMENT RECEIPT & ACKNOWLEDGEMENT SLIP', 105, 25, { align: 'center' });
  doc.setFontSize(7.5);
  doc.text('GOVERNMENT OF INDIA', 105, 30, { align: 'center' });

  let y = 42;

  // Key Summary Box (ARN & Appointment Time)
  doc.setFillColor(240, 244, 248);
  doc.roundedRect(10, y, 190, 32, 2, 2, 'F');
  doc.setDrawColor(180, 200, 220);
  doc.roundedRect(10, y, 190, 32, 2, 2, 'D');

  doc.setTextColor(11, 37, 69);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('APPLICATION REFERENCE NUMBER (ARN):', 16, y + 8);
  doc.setFontSize(13);
  doc.setTextColor(217, 83, 30); // MEA Saffron
  doc.text(app.id, 16, y + 16);

  doc.setTextColor(11, 37, 69);
  doc.setFontSize(8);
  doc.text('FILE NUMBER:', 16, y + 23);
  doc.setFontSize(10);
  doc.text(app.fileNumber, 16, y + 29);

  // Appointment details column
  doc.setFontSize(8);
  doc.text('APPOINTMENT DATE & TIME:', 110, y + 8);
  doc.setFontSize(11);
  doc.setTextColor(19, 117, 71); // Green
  doc.text(`${apt.date} at ${apt.timeSlot}`, 110, y + 15);

  doc.setTextColor(11, 37, 69);
  doc.setFontSize(8);
  doc.text('REPORTING TIME:', 110, y + 22);
  doc.setFontSize(10);
  doc.text(`${apt.reportingTime} (Batch: ${apt.batchNumber})`, 110, y + 28);

  y += 38;

  // Applicant Information Table
  doc.setFillColor(11, 37, 69);
  doc.rect(10, y, 190, 7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('APPLICANT & SERVICE DETAILS', 14, y + 5);

  y += 7;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(220, 225, 230);
  doc.rect(10, y, 190, 42, 'FD');

  const printRow = (label1: string, val1: string, label2: string, val2: string, curY: number) => {
    doc.setTextColor(100, 100, 100);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(label1, 14, curY);
    doc.text(label2, 110, curY);

    doc.setTextColor(20, 25, 35);
    doc.setFont('helvetica', 'bold');
    doc.text(val1, 55, curY);
    doc.text(val2, 155, curY);
  };

  printRow('Applicant Name:', `${applicant.givenName} ${applicant.surname}`.trim(), 'Date of Birth:', applicant.dob, y + 7);
  printRow('Service Applied:', `${app.serviceType} (${app.applicationType})`, 'Booklet Type:', app.bookletType.replace('_', ' '), y + 14);
  printRow('Gender / Marital Status:', `${applicant.gender} / ${applicant.maritalStatus}`, 'Non-ECR Status:', applicant.isEligibleNonECR ? 'YES' : 'NO', y + 21);
  printRow('Mobile Number:', app.address.mobileNumber, 'Email Address:', app.address.email, y + 28);
  printRow('Fee Paid:', `INR Rs.${app.feeAmount}`, 'Payment Reference:', app.paymentId || 'PAY_SUCCESS_NETBANKING', y + 35);

  y += 48;

  // PSK Venue Details
  doc.setFillColor(11, 37, 69);
  doc.rect(10, y, 190, 7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PASSPORT SEVA KENDRA (PSK) VENUE & ADDRESS', 14, y + 5);

  y += 7;
  doc.setFillColor(250, 252, 255);
  doc.rect(10, y, 190, 24, 'FD');

  doc.setTextColor(11, 37, 69);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(apt.pskName, 14, y + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(60, 70, 80);
  const pskLines = doc.splitTextToSize(apt.pskAddress, 180);
  doc.text(pskLines, 14, y + 12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(19, 117, 71);
  doc.text('Security Gate Entry: Valid Photo ID + This Printed Receipt Slip is MANDATORY.', 14, y + 21);

  y += 30;

  // Mandatory Documents Checklist Box
  doc.setFillColor(254, 249, 231); // Warm yellow alert
  doc.rect(10, y, 190, 48, 'F');
  doc.setDrawColor(230, 200, 100);
  doc.rect(10, y, 190, 48, 'D');

  doc.setTextColor(140, 80, 10);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('IMPORTANT INSTRUCTIONS FOR THE APPLICANT:', 14, y + 6);

  const instructions = [
    '1. Please arrive at the PSK 15 minutes before your scheduled Reporting Time.',
    '2. Bring all ORIGINAL documents along with one set of self-attested photocopies (Proof of DOB, Address & Non-ECR).',
    '3. Photographs are captured live at Counter A in PSK; no need to bring printed photos (except for infants <4 years).',
    '4. Mobile phones must be kept on silent mode inside the PSK premises.',
    '5. Entry into PSK is strictly restricted to the applicant only (accompanying persons allowed only for minors/differently-abled).',
    '6. You can track real-time status online at https://passportindia.gov.in using ARN: ' + app.id,
  ];

  doc.setTextColor(50, 50, 50);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  let insY = y + 12;
  instructions.forEach((ins) => {
    doc.text(ins, 14, insY);
    insY += 5.5;
  });

  // Footer barcode mockup
  y += 54;
  doc.setDrawColor(40, 40, 40);
  doc.setLineWidth(0.6);
  for (let i = 0; i < 60; i++) {
    const barW = (i % 3 === 0 ? 1.5 : 0.6);
    doc.setLineWidth(barW);
    doc.line(15 + i * 2.8, y, 15 + i * 2.8, y + 10);
  }
  doc.setFont('courier', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(20, 20, 20);
  doc.text(`*${app.id}*`, 105, y + 14, { align: 'center' });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(6.5);
  doc.setTextColor(120, 120, 120);
  doc.text('This is an electronically generated receipt and does not require a physical signature.', 105, y + 19, { align: 'center' });

  doc.save(`Passport_Appointment_Receipt_${app.id}.pdf`);
}

