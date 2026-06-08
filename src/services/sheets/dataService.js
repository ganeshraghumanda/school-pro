// =============================================================
// School Data Service — Real data from Google Sheets
// Sheet ID: 1NF3cpQpoLF22qYT1zWmgCvnJGq-aKV3t7ay88elU5Dw
// =============================================================

// Google Sheet ID
export const SHEET_ID = '1NF3cpQpoLF22qYT1zWmgCvnJGq-aKV3t7ay88elU5Dw';

// CSV Export base URL
const SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=0`;

// ---- Login Credentials ----
// These match Firebase Auth users that need to be created
export const CREDENTIALS = {
  principal: {
    email: 'principal@antigravity.edu',
    password: 'Admin@123',
    name: 'Dr. Rajesh Verma',
    role: 'Principal',
  },
  teachers: [
    { email: 'teacher1@antigravity.edu', password: 'Teacher@123', name: 'Mrs. Priya Sharma', class: '1st', role: 'Teacher' },
    { email: 'teacher2@antigravity.edu', password: 'Teacher@123', name: 'Mr. Arjun Mehta', class: '2nd', role: 'Teacher' },
  ],
  // Parent phone numbers from Google Sheet — login via OTP
  parentPhones: [
    '6304438488', '9726360971', '9152246275', '9402104065', '9741580895',
    '9822113500', '9406819991', '9108780419', '9562705171', '9383975609',
    '9492750748', '9532990767', '9148578655', '9154930149', '9703246271',
  ],
};

// ---- Students Data (from Google Sheet gid=0) ----
export const STUDENTS_DATA = [
  { id: '101', name: 'Pari Singh', class: '1st', fee: 5000, totalAbsents: 2, attendancePercent: 93, fatherName: 'Anika Gupta', motherName: 'Navya Rao', parentPhone: '6304438488', altPhone: '9331009561', address: 'Delhi', joinYear: 2023 },
  { id: '102', name: 'Aarav Malhotra', class: '1st', fee: 5000, totalAbsents: 0, attendancePercent: 100, fatherName: 'Anika Chopra', motherName: 'Vivaan Verma', parentPhone: '9726360971', altPhone: '9478918222', address: 'Mumbai', joinYear: 2023 },
  { id: '103', name: 'Shaurya Das', class: '1st', fee: 5000, totalAbsents: 1, attendancePercent: 96, fatherName: 'Pari Patel', motherName: 'Saanvi Malhotra', parentPhone: '9152246275', altPhone: '9154267347', address: 'Ahmedabad', joinYear: 2023 },
  { id: '104', name: 'Aryan Patel', class: '1st', fee: 5000, totalAbsents: 5, attendancePercent: 83, fatherName: 'Aryan Patel', motherName: 'Aaryan Reddy', parentPhone: '9402104065', altPhone: '9631388604', address: 'Kolkata', joinYear: 2023 },
  { id: '105', name: 'Ishani Singh', class: '1st', fee: 5000, totalAbsents: 0, attendancePercent: 100, fatherName: 'Shaurya Rao', motherName: 'Pari Malhotra', parentPhone: '9741580895', altPhone: '9802506364', address: 'Chennai', joinYear: 2023 },
  { id: '106', name: 'Anika Malhotra', class: '1st', fee: 5000, totalAbsents: 3, attendancePercent: 90, fatherName: 'Saanvi Das', motherName: 'Anika Khan', parentPhone: '9822113500', altPhone: '9605288784', address: 'Hyderabad', joinYear: 2023 },
  { id: '107', name: 'Kiara Jha', class: '1st', fee: 5000, totalAbsents: 1, attendancePercent: 96, fatherName: 'Riya Mehta', motherName: 'Kavya Sharma', parentPhone: '9406819991', altPhone: '9676267306', address: 'Bangalore', joinYear: 2023 },
  { id: '108', name: 'Vivaan Verma', class: '1st', fee: 5000, totalAbsents: 2, attendancePercent: 93, fatherName: 'Aryan Bose', motherName: 'Vihaan Mehta', parentPhone: '9108780419', altPhone: '9215424112', address: 'Pune', joinYear: 2023 },
  { id: '109', name: 'Karan Sharma', class: '1st', fee: 5000, totalAbsents: 0, attendancePercent: 100, fatherName: 'Kabir Reddy', motherName: 'Shaurya Singh', parentPhone: '9562705171', altPhone: '9243811545', address: 'Jaipur', joinYear: 2023 },
  { id: '110', name: 'Aarav Singh', class: '1st', fee: 5000, totalAbsents: 4, attendancePercent: 86, fatherName: 'Krishna Rao', motherName: 'Myra Rao', parentPhone: '9383975609', altPhone: '9881155839', address: 'Surat', joinYear: 2023 },
  { id: '111', name: 'Krishna Das', class: '1st', fee: 5000, totalAbsents: 1, attendancePercent: 96, fatherName: 'Navya Khan', motherName: 'Krishna Chopra', parentPhone: '9492750748', altPhone: '9920184955', address: 'Lucknow', joinYear: 2023 },
  { id: '112', name: 'Diya Verma', class: '1st', fee: 5000, totalAbsents: 0, attendancePercent: 100, fatherName: 'Ananya Reddy', motherName: 'Kiara Rao', parentPhone: '9532990767', altPhone: '9492922240', address: 'Kochi', joinYear: 2023 },
  { id: '113', name: 'Aarav Jha', class: '1st', fee: 5000, totalAbsents: 2, attendancePercent: 93, fatherName: 'Pari Kumar', motherName: 'Sai Gupta', parentPhone: '9148578655', altPhone: '9530121245', address: 'Visakhapatnam', joinYear: 2023 },
  { id: '114', name: 'Krishna Malhotra', class: '1st', fee: 5000, totalAbsents: 1, attendancePercent: 96, fatherName: 'Sai Das', motherName: 'Ishani Jha', parentPhone: '9154930149', altPhone: '9712335251', address: 'Bhopal', joinYear: 2023 },
  { id: '115', name: 'Pari Malhotra', class: '1st', fee: 5000, totalAbsents: 3, attendancePercent: 90, fatherName: 'Saanvi Gupta', motherName: 'Ishani Verma', parentPhone: '9703246271', altPhone: '9309009538', address: 'Trivandrum', joinYear: 2023 },
];

// ---- Computed Stats ----
export const getSchoolStats = () => {
  const totalStudents = STUDENTS_DATA.length;
  const presentToday = STUDENTS_DATA.filter(s => s.totalAbsents < 3).length;
  const avgAttendance = Math.round(STUDENTS_DATA.reduce((sum, s) => sum + s.attendancePercent, 0) / totalStudents);
  const totalFees = STUDENTS_DATA.reduce((sum, s) => sum + s.fee, 0);

  return {
    totalStudents,
    presentToday,
    absentToday: totalStudents - presentToday,
    attendancePercentage: avgAttendance,
    totalTeachers: 2,
    teachersPresent: 2,
    totalFees,
  };
};

// ---- Data Access Functions (MCP-ready interface) ----
export const getStudentById = (id) => STUDENTS_DATA.find(s => s.id === id);
export const getStudentsByClass = (className) => STUDENTS_DATA.filter(s => s.class === className);
export const getStudentByParentPhone = (phone) => STUDENTS_DATA.filter(s => s.parentPhone === phone || s.altPhone === phone);
export const getAllStudents = () => STUDENTS_DATA;

export const getTopStudentsByAttendance = (count = 5) =>
  [...STUDENTS_DATA].sort((a, b) => b.attendancePercent - a.attendancePercent).slice(0, count);

export const getLowestAttendanceStudents = (count = 5) =>
  [...STUDENTS_DATA].sort((a, b) => a.attendancePercent - b.attendancePercent).slice(0, count);

// Validate parent phone for login
export const isRegisteredParentPhone = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  return STUDENTS_DATA.some(s => s.parentPhone === cleaned || s.altPhone === cleaned);
};

// Fetch fresh data from Google Sheet (refresh button)
export const fetchFreshDataFromSheet = async () => {
  try {
    const response = await fetch(SHEET_CSV_URL);
    if (!response.ok) throw new Error('Failed to fetch sheet data');
    const csv = await response.text();
    const rows = csv.trim().split('\n').slice(1); // Skip header
    const students = rows.map(row => {
      const cols = row.split(',');
      return {
        id: cols[0]?.trim(),
        name: cols[1]?.trim(),
        class: cols[2]?.trim(),
        fee: parseInt(cols[3]?.trim()) || 0,
        totalAbsents: parseInt(cols[4]?.trim()) || 0,
        attendancePercent: parseFloat(cols[5]?.replace('%', '').trim()) || 0,
        fatherName: cols[7]?.trim(),
        motherName: cols[8]?.trim(),
        parentPhone: cols[9]?.trim(),
        altPhone: cols[10]?.trim(),
        address: cols[11]?.trim(),
        joinYear: parseInt(cols[12]?.trim()) || 2023,
      };
    }).filter(s => s.id && s.name);
    return { success: true, data: students };
  } catch (error) {
    console.error('Sheet fetch error:', error);
    return { success: false, error: error.message };
  }
};

export default {
  SHEET_ID,
  CREDENTIALS,
  STUDENTS_DATA,
  getSchoolStats,
  getStudentById,
  getStudentsByClass,
  getStudentByParentPhone,
  getAllStudents,
  getTopStudentsByAttendance,
  getLowestAttendanceStudents,
  isRegisteredParentPhone,
  fetchFreshDataFromSheet,
};
