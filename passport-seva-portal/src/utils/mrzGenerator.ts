// ICAO 9303 Machine Readable Zone (MRZ) generator for Indian Passports

function calculateCheckDigit(str: string): number {
  const weights = [7, 3, 1];
  let sum = 0;
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  for (let i = 0; i < str.length; i++) {
    const char = str[i].toUpperCase();
    let val = 0;
    if (char >= '0' && char <= '9') {
      val = parseInt(char, 10);
    } else if (char >= 'A' && char <= 'Z') {
      val = chars.indexOf(char);
    } else {
      val = 0;
    }
    sum += val * weights[i % 3];
  }
  return sum % 10;
}

function cleanString(str: string): string {
  return (str || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '<')
    .replace(/<+/g, '<');
}

export function generateIndianPassportMRZ(params: {
  surname: string;
  givenNames: string;
  passportNumber: string;
  nationality?: string;
  dob: string; // YYYY-MM-DD
  gender: string; // MALE, FEMALE, etc.
  issueDate?: string; // YYYY-MM-DD
  expiryDate?: string; // YYYY-MM-DD
  fileNumber?: string;
}): { line1: string; line2: string } {
  const nationality = params.nationality || 'IND';
  const cleanSurname = cleanString(params.surname).replace(/</g, '');
  const cleanGiven = cleanString(params.givenNames).replace(/</g, '<');

  // Format Name on Line 1: P<IND[SURNAME]<<[GIVEN_NAMES]<<<<<
  let nameField = `${cleanSurname}<<${cleanGiven}`;
  if (!cleanSurname) {
    nameField = cleanGiven;
  }
  let line1 = `P<${nationality}${nameField}`;
  line1 = line1.padEnd(44, '<').substring(0, 44);

  // Line 2 data
  const passNum = (params.passportNumber || 'Z1234567').toUpperCase().padEnd(9, '<').substring(0, 9);
  const passCheck = calculateCheckDigit(passNum);

  // Format DOB (YYMMDD)
  let dobStr = '950101';
  if (params.dob) {
    const parts = params.dob.split('-');
    if (parts.length === 3) {
      dobStr = `${parts[0].slice(2)}${parts[1].padStart(2, '0')}${parts[2].padStart(2, '0')}`;
    }
  }
  const dobCheck = calculateCheckDigit(dobStr);

  // Gender
  const sexChar = params.gender === 'FEMALE' ? 'F' : params.gender === 'TRANSGENDER' ? 'X' : 'M';

  // Expiry date (10 years from issue date or today)
  let expStr = '360824';
  if (params.expiryDate) {
    const parts = params.expiryDate.split('-');
    if (parts.length === 3) {
      expStr = `${parts[0].slice(2)}${parts[1].padStart(2, '0')}${parts[2].padStart(2, '0')}`;
    }
  }
  const expCheck = calculateCheckDigit(expStr);

  // Optional data (e.g. File number or aadhaar hash)
  const optData = cleanString(params.fileNumber || 'DEL019284').padEnd(14, '<').substring(0, 14);
  const optCheck = calculateCheckDigit(optData);

  // Composite check digit over: passNum + passCheck + dobStr + dobCheck + expStr + expCheck + optData + optCheck
  const compositeStr = `${passNum}${passCheck}${dobStr}${dobCheck}${expStr}${expCheck}${optData}${optCheck}`;
  const compCheck = calculateCheckDigit(compositeStr);

  const line2 = `${passNum}${passCheck}${nationality}${dobStr}${dobCheck}${sexChar}${expStr}${expCheck}${optData}${optCheck}${compCheck}`.padEnd(44, '<').substring(0, 44);

  return { line1, line2 };
}
