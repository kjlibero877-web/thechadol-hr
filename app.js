const {
  useState,
  useEffect,
  useRef
} = React;
// Recharts - 사용 시점에 동적 로딩
function getRC(name) {
  return (window.Recharts || {})[name] || (() => null);
}
const BarChart = p => {
  const C = getRC("BarChart");
  return C ? React.createElement(C, p, p.children) : null;
};
const Bar = p => {
  const C = getRC("Bar");
  return C ? React.createElement(C, p, p.children) : null;
};
const XAxis = p => {
  const C = getRC("XAxis");
  return C ? React.createElement(C, p) : null;
};
const YAxis = p => {
  const C = getRC("YAxis");
  return C ? React.createElement(C, p) : null;
};
const Tooltip = p => {
  const C = getRC("Tooltip");
  return C ? React.createElement(C, p) : null;
};
const ResponsiveContainer = p => {
  const C = getRC("ResponsiveContainer");
  return C ? React.createElement(C, p, p.children) : React.createElement("div", {
    style: {
      width: "100%",
      height: p.height || 200
    }
  });
};
const PieChart = p => {
  const C = getRC("PieChart");
  return C ? React.createElement(C, p, p.children) : null;
};
const Pie = p => {
  const C = getRC("Pie");
  return C ? React.createElement(C, p, p.children) : null;
};
const Cell = p => {
  const C = getRC("Cell");
  return C ? React.createElement(C, p) : null;
};
const Legend = p => {
  const C = getRC("Legend");
  return C ? React.createElement(C, p) : null;
};

/* ═══════════════════════ SAMPLE DATA ═══════════════════════ */
const INIT_EMPLOYEES = [{
  id: 1,
  name: "김민준",
  gender: "남",
  birthDate: "1990-05-12",
  phone: "010-1234-5678",
  email: "minjun.kim@thechadol.com",
  address: "서울시 마포구 망원동 123-4",
  dept: "운영",
  position: "매니저",
  rank: "대리",
  employType: "정규직",
  joinDate: "2021-03-15",
  resignDate: "",
  status: "재직",
  photo: null,
  role: "admin",
  career: [{
    company: "서울치킨 망원점",
    position: "부점장",
    startDate: "2018-04",
    endDate: "2021-02",
    desc: "매장 전반 운영 및 직원 관리"
  }],
  education: [{
    school: "한양대학교",
    major: "경영학과",
    degree: "학사",
    graduateDate: "2015-02"
  }],
  certifications: [{
    name: "위생사",
    issuer: "한국보건의료인국가시험원",
    date: "2019-08"
  }],
  emergency: {
    name: "김부모",
    relation: "부",
    phone: "010-9988-7766"
  },
  bankAccount: "신한은행 110-234-567890",
  baseSalary: 2800000,
  memo: "성실하고 책임감 강함.",
  totalLeave: 15,
  documents: []
}, {
  id: 2,
  name: "이서연",
  gender: "여",
  birthDate: "1995-08-23",
  phone: "010-2345-6789",
  email: "seoyeon.lee@thechadol.com",
  address: "서울시 은평구 녹번동 56-7",
  dept: "주방",
  position: "주방장",
  rank: "주임",
  employType: "정규직",
  joinDate: "2022-06-01",
  resignDate: "",
  status: "재직",
  photo: null,
  role: "employee",
  career: [{
    company: "강남한우",
    position: "조리사",
    startDate: "2019-03",
    endDate: "2022-05",
    desc: "육류 손질 및 메뉴 개발"
  }],
  education: [{
    school: "인천 조리고등학교",
    major: "조리과",
    degree: "졸업",
    graduateDate: "2014-02"
  }],
  certifications: [{
    name: "조리기능사(한식)",
    issuer: "한국산업인력공단",
    date: "2018-11"
  }],
  emergency: {
    name: "이엄마",
    relation: "모",
    phone: "010-8877-6655"
  },
  bankAccount: "국민은행 123-456-789012",
  baseSalary: 2600000,
  memo: "조리 실력 탁월.",
  totalLeave: 15,
  documents: []
}, {
  id: 3,
  name: "박지호",
  gender: "남",
  birthDate: "1988-11-30",
  phone: "010-3456-7890",
  email: "jiho.park@thechadol.com",
  address: "경기도 고양시 일산동구 장항동 789",
  dept: "운영",
  position: "부매니저",
  rank: "사원",
  employType: "정규직",
  joinDate: "2020-01-10",
  resignDate: "",
  status: "재직",
  photo: null,
  role: "employee",
  career: [],
  education: [{
    school: "경기대학교",
    major: "식품영양학과",
    degree: "학사",
    graduateDate: "2012-02"
  }],
  certifications: [],
  emergency: {
    name: "박배우자",
    relation: "배우자",
    phone: "010-5544-3322"
  },
  bankAccount: "우리은행 234-567-890123",
  baseSalary: 2500000,
  memo: "꼼꼼한 재고 관리.",
  totalLeave: 15,
  documents: []
}, {
  id: 4,
  name: "최수아",
  gender: "여",
  birthDate: "1999-03-07",
  phone: "010-4567-8901",
  email: "sua.choi@thechadol.com",
  address: "서울시 서대문구 홍제동 22-1",
  dept: "홀서빙",
  position: "서버",
  rank: "사원",
  employType: "계약직",
  joinDate: "2023-04-20",
  resignDate: "",
  status: "재직",
  photo: null,
  role: "employee",
  career: [],
  education: [{
    school: "서울여자대학교",
    major: "경영학과",
    degree: "재학",
    graduateDate: ""
  }],
  certifications: [],
  emergency: {
    name: "최아버지",
    relation: "부",
    phone: "010-1122-3344"
  },
  bankAccount: "카카오뱅크 333-456-789012",
  baseSalary: 2200000,
  memo: "밝은 서비스 태도.",
  totalLeave: 11,
  documents: []
}, {
  id: 5,
  name: "정다은",
  gender: "여",
  birthDate: "1993-07-18",
  phone: "010-5678-9012",
  email: "daeun.jung@thechadol.com",
  address: "서울시 강서구 화곡동 101-5",
  dept: "주방",
  position: "부주방장",
  rank: "주임",
  employType: "정규직",
  joinDate: "2022-09-05",
  resignDate: "",
  status: "재직",
  photo: null,
  role: "employee",
  career: [],
  education: [{
    school: "한국조리사관학교",
    major: "한국조리학과",
    degree: "전문학사",
    graduateDate: "2014-02"
  }],
  certifications: [{
    name: "조리기능사(한식)",
    issuer: "한국산업인력공단",
    date: "2016-06"
  }],
  emergency: {
    name: "정오빠",
    relation: "형제",
    phone: "010-9900-8811"
  },
  bankAccount: "하나은행 456-789-012345",
  baseSalary: 2550000,
  memo: "",
  totalLeave: 15,
  documents: []
}, {
  id: 6,
  name: "한승우",
  gender: "남",
  birthDate: "2001-12-25",
  phone: "010-6789-0123",
  email: "seungwoo.han@thechadol.com",
  address: "서울시 노원구 상계동 303",
  dept: "홀서빙",
  position: "서버",
  rank: "사원",
  employType: "파트타임",
  joinDate: "2023-11-01",
  resignDate: "2026-02-28",
  status: "퇴직",
  photo: null,
  role: "employee",
  career: [],
  education: [{
    school: "서울대학교",
    major: "사회학과",
    degree: "재학",
    graduateDate: ""
  }],
  certifications: [],
  emergency: {
    name: "한어머니",
    relation: "모",
    phone: "010-7766-5544"
  },
  bankAccount: "토스뱅크 789-012-345678",
  baseSalary: 1800000,
  memo: "야간 파트 전담.",
  totalLeave: 11,
  documents: []
}];
const INIT_LEAVES = [{
  id: 1,
  empId: 1,
  type: "연차",
  startDate: "2026-01-10",
  endDate: "2026-01-10",
  days: 1,
  reason: "개인 사정",
  status: "승인",
  appliedAt: "2026-01-08"
}, {
  id: 2,
  empId: 2,
  type: "연차",
  startDate: "2026-02-14",
  endDate: "2026-02-15",
  days: 2,
  reason: "가족 행사",
  status: "승인",
  appliedAt: "2026-02-10"
}, {
  id: 3,
  empId: 3,
  type: "반차",
  startDate: "2026-03-05",
  endDate: "2026-03-05",
  days: 0.5,
  reason: "병원 진료",
  status: "승인",
  appliedAt: "2026-03-03"
}, {
  id: 4,
  empId: 1,
  type: "연차",
  startDate: "2026-03-20",
  endDate: "2026-03-21",
  days: 2,
  reason: "여행",
  status: "대기",
  appliedAt: "2026-03-15"
}, {
  id: 5,
  empId: 4,
  type: "연차",
  startDate: "2026-03-25",
  endDate: "2026-03-26",
  days: 2,
  reason: "결혼 준비",
  status: "대기",
  appliedAt: "2026-03-16"
}];
const INIT_ATTENDANCE = [{
  id: 1,
  empId: 1,
  date: "2026-03-18",
  clockIn: "08:55",
  clockOut: "18:10",
  status: "정상"
}, {
  id: 2,
  empId: 2,
  date: "2026-03-18",
  clockIn: "09:05",
  clockOut: "18:00",
  status: "지각"
}, {
  id: 3,
  empId: 3,
  date: "2026-03-18",
  clockIn: "08:50",
  clockOut: "17:55",
  status: "정상"
}, {
  id: 4,
  empId: 4,
  date: "2026-03-18",
  clockIn: "09:00",
  clockOut: "18:00",
  status: "정상"
}, {
  id: 5,
  empId: 5,
  date: "2026-03-18",
  clockIn: "08:45",
  clockOut: "18:05",
  status: "정상"
}, {
  id: 6,
  empId: 1,
  date: "2026-03-17",
  clockIn: "09:00",
  clockOut: "18:00",
  status: "정상"
}, {
  id: 7,
  empId: 2,
  date: "2026-03-17",
  clockIn: "09:00",
  clockOut: "17:30",
  status: "조퇴"
}];
const INIT_SALARY = [{
  id: 1,
  empId: 1,
  month: "2026-02",
  baseSalary: 2800000,
  overtime: 150000,
  bonus: 0,
  deductNational: 126000,
  deductHealth: 99540,
  deductEmployment: 22400,
  deductIncomeTax: 71600,
  netPay: 2630460,
  paidAt: "2026-03-10",
  memo: ""
}, {
  id: 2,
  empId: 2,
  month: "2026-02",
  baseSalary: 2600000,
  overtime: 80000,
  bonus: 0,
  deductNational: 117000,
  deductHealth: 92340,
  deductEmployment: 21600,
  deductIncomeTax: 52000,
  netPay: 2397060,
  paidAt: "2026-03-10",
  memo: ""
}, {
  id: 3,
  empId: 3,
  month: "2026-02",
  baseSalary: 2500000,
  overtime: 0,
  bonus: 0,
  deductNational: 112500,
  deductHealth: 88750,
  deductEmployment: 20000,
  deductIncomeTax: 46200,
  netPay: 2232550,
  paidAt: "2026-03-10",
  memo: ""
}, {
  id: 4,
  empId: 4,
  month: "2026-02",
  baseSalary: 2200000,
  overtime: 0,
  bonus: 0,
  deductNational: 99000,
  deductHealth: 78100,
  deductEmployment: 17600,
  deductIncomeTax: 21900,
  netPay: 1983400,
  paidAt: "2026-03-10",
  memo: ""
}, {
  id: 5,
  empId: 5,
  month: "2026-02",
  baseSalary: 2550000,
  overtime: 60000,
  bonus: 0,
  deductNational: 114750,
  deductHealth: 90545,
  deductEmployment: 20600,
  deductIncomeTax: 51000,
  netPay: 2333105,
  paidAt: "2026-03-10",
  memo: ""
}];
const INIT_NOTICES = [{
  id: 1,
  title: "[필독] 3월 위생교육 일정 안내",
  content: "3월 25일(화) 오전 10시에 전체 직원 대상 위생교육을 실시합니다.\n장소: 2층 교육실\n참석 필수입니다.",
  author: "김민준",
  authorId: 1,
  createdAt: "2026-03-15",
  important: true,
  views: 12
}, {
  id: 2,
  title: "4월 근무 스케줄 공지",
  content: "4월 근무 스케줄이 확정되었습니다.\n변경 요청은 3월 20일까지 매니저에게 문의해 주세요.",
  author: "김민준",
  authorId: 1,
  createdAt: "2026-03-10",
  important: false,
  views: 25
}, {
  id: 3,
  title: "봄맞이 메뉴 업데이트 안내",
  content: "4월 1일부터 봄 시즌 신메뉴가 추가됩니다.\n주방팀은 3월 28일 사전 교육에 참석해 주세요.",
  author: "김민준",
  authorId: 1,
  createdAt: "2026-03-08",
  important: false,
  views: 18
}];

// 계정 데이터 - 직원 ID와 연결
const INIT_ACCOUNTS = [{
  id: "admin",
  pw: "1234",
  empId: 1,
  role: "admin",
  active: true,
  createdAt: "2021-03-15",
  lastLogin: "2026-03-19"
}, {
  id: "emp001",
  pw: "1234",
  empId: 2,
  role: "employee",
  active: true,
  createdAt: "2022-06-01",
  lastLogin: "2026-03-18"
}, {
  id: "emp002",
  pw: "1234",
  empId: 3,
  role: "employee",
  active: true,
  createdAt: "2020-01-10",
  lastLogin: "2026-03-17"
}, {
  id: "emp003",
  pw: "1234",
  empId: 4,
  role: "employee",
  active: true,
  createdAt: "2023-04-20",
  lastLogin: "2026-03-15"
}, {
  id: "emp004",
  pw: "1234",
  empId: 5,
  role: "employee",
  active: true,
  createdAt: "2022-09-05",
  lastLogin: "2026-03-10"
}, {
  id: "emp005",
  pw: "1234",
  empId: 6,
  role: "employee",
  active: false,
  createdAt: "2023-11-01",
  lastLogin: "2026-02-28"
}];

// 조직 설정 (부서/직급/고용형태 - 관리자가 추가·수정·삭제 가능)
const INIT_SETTINGS = {
  depts: [{
    id: 1,
    name: "운영",
    color: "#f59e0b",
    order: 1
  }, {
    id: 2,
    name: "주방",
    color: "#10b981",
    order: 2
  }, {
    id: 3,
    name: "홀서빙",
    color: "#3b82f6",
    order: 3
  }, {
    id: 4,
    name: "배달",
    color: "#ec4899",
    order: 4
  }, {
    id: 5,
    name: "관리",
    color: "#8b5cf6",
    order: 5
  }],
  ranks: [{
    id: 1,
    name: "대표",
    order: 1
  }, {
    id: 2,
    name: "부장",
    order: 2
  }, {
    id: 3,
    name: "과장",
    order: 3
  }, {
    id: 4,
    name: "대리",
    order: 4
  }, {
    id: 5,
    name: "주임",
    order: 5
  }, {
    id: 6,
    name: "사원",
    order: 6
  }],
  employTypes: [{
    id: 1,
    name: "정규직",
    color: "#3b82f6",
    order: 1
  }, {
    id: 2,
    name: "계약직",
    color: "#f59e0b",
    order: 2
  }, {
    id: 3,
    name: "파트타임",
    color: "#10b981",
    order: 3
  }, {
    id: 4,
    name: "인턴",
    color: "#8b5cf6",
    order: 4
  }]
};

/* ═══════════════════════ CONSTANTS ═══════════════════════ */
const DEPT_COLORS = {
  "운영": "#f59e0b",
  "주방": "#10b981",
  "홀서빙": "#3b82f6",
  "관리": "#8b5cf6",
  "배달": "#ec4899"
};
// 설정에서 부서 색상을 동적으로 가져오는 헬퍼 (settings 없으면 fallback)
function getDeptColor(deptName, settings) {
  if (settings?.depts) {
    const found = settings.depts.find(d => d.name === deptName);
    if (found) return found.color;
  }
  return DEPT_COLORS[deptName] || "#94a3b8";
}
const STATUS_COLORS = {
  "정상": "#10b981",
  "지각": "#f59e0b",
  "조퇴": "#f97316",
  "결근": "#ef4444",
  "휴가": "#3b82f6"
};
const LEAVE_STATUS = {
  "승인": {
    bg: "#d1fae5",
    color: "#065f46"
  },
  "대기": {
    bg: "#fef3c7",
    color: "#92400e"
  },
  "반려": {
    bg: "#fee2e2",
    color: "#991b1b"
  }
};
const AVATAR_COLORS = ["#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4", "#84cc16", "#f97316"];
const fmt = n => n?.toLocaleString("ko-KR") || "0";
const calcUsed = (empId, leaves) => leaves.filter(l => String(l.empId) === String(empId) && l.status === "승인").reduce((s, l) => s + l.days, 0);
const avatarColor = name => AVATAR_COLORS[(name?.charCodeAt(0) || 0) % AVATAR_COLORS.length];
const todayStr = new Date().toISOString().slice(0, 10);

/* ─── 근로기준법 제60조 연차 자동 계산 ───
   · 1년 미만: 개근한 달마다 1일 (최대 11일)
   · 1년 이상 ~ 3년 미만: 15일
   · 3년 이상: 15일 + floor((years-1)/2) 가산, 최대 25일
*/
function calcAutoLeave(joinDate, baseDate) {
  if (!joinDate) return {
    total: 15,
    years: 0,
    months: 0,
    detail: ""
  };
  const join = new Date(joinDate);
  const base = baseDate ? new Date(baseDate) : new Date();
  const diffMs = base - join;
  if (diffMs < 0) return {
    total: 0,
    years: 0,
    months: 0,
    detail: "입사 전"
  };
  const totalMonths = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 30.4375));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  let total, detail;
  if (years < 1) {
    total = Math.min(totalMonths, 11);
    detail = "입사 " + totalMonths + "개월 → 월 1일 × " + total + "개월";
  } else {
    const bonus = Math.floor((years - 1) / 2);
    total = Math.min(15 + bonus, 25);
    detail = "근속 " + years + "년 " + months + "개월 → 15일" + (bonus > 0 ? " + 가산 " + bonus + "일" : "");
  }
  return {
    total,
    years,
    months,
    totalMonths,
    detail
  };
}

/* 연차 자동계산 여부: emp.autoLeave === true 이면 자동, false/undefined 면 수동(totalLeave 사용) */
function getEffectiveLeaveAt(emp, atDate) {
  if (emp.autoLeave !== false) {
    return calcAutoLeave(emp.joinDate, atDate).total;
  }
  return emp.totalLeave || 15;
}
function getEffectiveLeave(emp) {
  return getEffectiveLeaveAt(emp);
}

/* ─── 입사일 기준 연차 회계연도(anniversary) 계산 ───
   입사일을 기준으로 매년 리셋되는 "이번 기간(start~end)"과
   "직전 기간(prevStart~prevEnd)"을 구한다. 입사 1년 미만이면 직전 기간 없음(null). */
function addYearsUTC(d, n) {
  const r = new Date(d.getTime());
  r.setUTCFullYear(r.getUTCFullYear() + n);
  return r;
}
function getLeaveYearRange(joinDate, baseDate) {
  if (!joinDate) return null;
  const join = new Date(joinDate);
  const base = baseDate ? new Date(baseDate) : new Date();
  if (isNaN(join.getTime()) || base < join) return null;
  let n = base.getUTCFullYear() - join.getUTCFullYear();
  let start = addYearsUTC(join, n);
  while (start > base) {
    n--;
    start = addYearsUTC(join, n);
  }
  while (addYearsUTC(join, n + 1) <= base) {
    n++;
    start = addYearsUTC(join, n);
  }
  const end = new Date(addYearsUTC(join, n + 1).getTime() - 86400000);
  const prevStart = n > 0 ? addYearsUTC(join, n - 1) : null;
  const prevEnd = n > 0 ? new Date(start.getTime() - 86400000) : null;
  const toStr = d => d ? d.toISOString().slice(0, 10) : null;
  return {
    start: toStr(start),
    end: toStr(end),
    prevStart: toStr(prevStart),
    prevEnd: toStr(prevEnd),
    yearIndex: n
  };
}

/* 특정 기간(start~end) 내 "시작일" 기준으로 사용한 연차만 집계 (전년/올해 구분용) */
function calcUsedInRange(empId, leaves, start, end) {
  if (!start) return 0;
  return leaves.filter(l => String(l.empId) === String(empId) && l.status === "승인" && l.startDate >= start && l.startDate <= end).reduce((s, l) => s + l.days, 0);
}

/* 입사일 기준 회계연도별 연차 통계
   - currentTotal/currentUsed/currentRemaining: 이번 기간(올해) 기준, 실제 신청·사용에 쓰임
   - prevTotal/prevUsed/prevUnused: 직전 기간(작년) 기준, 참고 표시 전용 (올해 잔여에 합산되지 않고 사용도 불가) */
function getLeaveYearStats(emp, leaves, baseDate) {
  const range = getLeaveYearRange(emp.joinDate, baseDate);
  if (!range) {
    const total = getEffectiveLeaveAt(emp, baseDate);
    const used = calcUsed(emp.id, leaves);
    return {
      currentTotal: total,
      currentUsed: used,
      currentRemaining: total - used,
      prevTotal: 0,
      prevUsed: 0,
      prevUnused: 0,
      periodStart: null,
      periodEnd: null
    };
  }
  const currentTotal = getEffectiveLeaveAt(emp, baseDate);
  const currentUsed = calcUsedInRange(emp.id, leaves, range.start, range.end);
  const currentRemaining = currentTotal - currentUsed;
  let prevTotal = 0,
    prevUsed = 0,
    prevUnused = 0;
  if (range.prevStart) {
    prevTotal = getEffectiveLeaveAt(emp, range.prevEnd);
    prevUsed = calcUsedInRange(emp.id, leaves, range.prevStart, range.prevEnd);
    prevUnused = Math.max(prevTotal - prevUsed, 0);
  }
  return {
    currentTotal,
    currentUsed,
    currentRemaining,
    prevTotal,
    prevUsed,
    prevUnused,
    periodStart: range.start,
    periodEnd: range.end
  };
}

/* ═══════════════════════ BASE UI ═══════════════════════ */
function Avatar({
  name,
  photo,
  size = 36
}) {
  if (photo) return /*#__PURE__*/React.createElement("img", {
    src: photo,
    alt: name,
    style: {
      width: size,
      height: size,
      borderRadius: "50%",
      objectFit: "cover",
      flexShrink: 0
    }
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: "50%",
      background: avatarColor(name),
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontWeight: 800,
      fontSize: size * 0.38,
      flexShrink: 0
    }
  }, name?.slice(0, 1) || "?");
}
function Badge({
  text,
  bg,
  color
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      padding: "2px 10px",
      borderRadius: 99,
      fontSize: 11,
      fontWeight: 700,
      background: bg,
      color
    }
  }, text);
}
function Card({
  children,
  style = {},
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      background: "#fff",
      borderRadius: 14,
      border: "1px solid #e8ecf0",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      ...style
    }
  }, children);
}
function Modal({
  title,
  onClose,
  children,
  wide
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.55)",
      zIndex: 9999,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: 18,
      width: "100%",
      maxWidth: wide ? 740 : 520,
      boxShadow: "0 32px 80px rgba(0,0,0,0.3)",
      maxHeight: "90vh",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 24px",
      borderBottom: "1px solid #f1f5f9",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: 16,
      color: "#0f172a"
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: 24,
      color: "#94a3b8",
      lineHeight: 1,
      padding: 0
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      overflowY: "auto"
    }
  }, children)));
}
function InputField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  disabled
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      fontSize: 11,
      fontWeight: 700,
      color: "#64748b",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      marginBottom: 5
    }
  }, label), /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    value: value || "",
    onChange: onChange,
    disabled: disabled,
    style: {
      width: "100%",
      padding: "9px 12px",
      borderRadius: 8,
      fontSize: 13,
      border: "1.5px solid #e2e8f0",
      outline: "none",
      background: disabled ? "#f8fafc" : "#fff",
      color: disabled ? "#94a3b8" : "#0f172a",
      boxSizing: "border-box"
    }
  }));
}
function SelectField({
  label,
  value,
  onChange,
  options
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      fontSize: 11,
      fontWeight: 700,
      color: "#64748b",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      marginBottom: 5
    }
  }, label), /*#__PURE__*/React.createElement("select", {
    value: value || "",
    onChange: onChange,
    style: {
      width: "100%",
      padding: "9px 12px",
      borderRadius: 8,
      fontSize: 13,
      border: "1.5px solid #e2e8f0",
      outline: "none",
      background: "#fff",
      color: "#0f172a"
    }
  }, options.map(o => typeof o === "string" ? /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))));
}
function Btn({
  onClick,
  children,
  variant = "primary",
  small,
  style = {},
  disabled
}) {
  const V = {
    primary: {
      background: "#f59e0b",
      color: "#fff",
      border: "none"
    },
    secondary: {
      background: "#f1f5f9",
      color: "#334155",
      border: "none"
    },
    danger: {
      background: "#fee2e2",
      color: "#dc2626",
      border: "none"
    },
    ghost: {
      background: "transparent",
      color: "#64748b",
      border: "1.5px solid #e2e8f0"
    },
    success: {
      background: "#d1fae5",
      color: "#065f46",
      border: "none"
    },
    blue: {
      background: "#eff6ff",
      color: "#1d4ed8",
      border: "none"
    }
  };
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    disabled: disabled,
    style: {
      ...V[variant],
      padding: small ? "5px 12px" : "9px 18px",
      borderRadius: 8,
      fontWeight: 700,
      fontSize: small ? 11 : 13,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, children);
}
function StatCard({
  icon,
  label,
  value,
  sub,
  color
}) {
  return /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: "18px 20px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      marginBottom: 8
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 900,
      color,
      letterSpacing: "-1px"
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "#0f172a",
      marginTop: 2
    }
  }, label), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "#94a3b8",
      marginTop: 2
    }
  }, sub));
}

/* ═══════════════════════ FIREBASE LOGIN ═══════════════════════ */
function FirebaseLoginScreen({
  auth,
  db,
  onLogin,
  employees
}) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [setupForm, setSetupForm] = useState({
    email: "admin@thechadol.hr",
    pw: "",
    pwConfirm: ""
  });
  const [setupErr, setSetupErr] = useState("");
  async function handleLogin() {
    if (!email.trim()) {
      setErr("이메일을 입력해주세요.");
      return;
    }
    if (!pw) {
      setErr("비밀번호를 입력해주세요.");
      return;
    }
    setLoading(true);
    setErr("");
    try {
      await auth.signInWithEmailAndPassword(email.trim(), pw);
      // 성공 시 onAuthStateChanged가 자동 처리 → loading은 finally에서 해제
    } catch (e) {
      console.error("Login error:", e.code, e.message);
      const code = e.code || "";
      if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") setErr("이메일 또는 비밀번호가 올바르지 않습니다.");else if (code === "auth/invalid-email") setErr("올바른 이메일 형식이 아닙니다.");else if (code === "auth/too-many-requests") setErr("로그인 시도가 너무 많습니다. 잠시 후 다시 시도해주세요.");else if (code === "auth/unauthorized-domain") setErr("이 도메인은 Firebase에서 허용되지 않았습니다.\nFirebase Console > Authentication > Settings > 승인된 도메인을 확인하세요.");else if (code === "auth/network-request-failed") setErr("네트워크 오류입니다. 인터넷 연결을 확인해주세요.");else setErr("로그인 실패: " + (e.message || e.code || "알 수 없는 오류"));
    } finally {
      // 성공/실패 모두 loading 해제
      setLoading(false);
    }
  }

  // Enter 키 로그인 지원
  function handleKeyDown(e) {
    if (e.key === "Enter" && !loading) handleLogin();
  }
  async function handleSetup() {
    setSetupErr("");
    if (!setupForm.email || !setupForm.pw) {
      setSetupErr("모든 항목을 입력해주세요.");
      return;
    }
    if (setupForm.pw.length < 6) {
      setSetupErr("비밀번호는 6자리 이상이어야 합니다.");
      return;
    }
    if (setupForm.pw !== setupForm.pwConfirm) {
      setSetupErr("비밀번호가 일치하지 않습니다.");
      return;
    }
    setLoading(true);
    try {
      // 관리자 계정 생성
      const cred = await auth.createUserWithEmailAndPassword(setupForm.email, setupForm.pw);
      // 첫 번째 직원 ID를 1번으로 설정 (샘플데이터 기준 김민준)
      const empId = 1;
      await db.collection("userProfiles").doc(cred.user.uid).set({
        loginId: "admin",
        email: setupForm.email,
        empId,
        role: "admin",
        active: true,
        createdAt: new Date().toISOString().slice(0, 10),
        lastLogin: "-"
      });
      // 샘플 데이터 초기 업로드
      await seedInitialData(db);
      setShowSetup(false);
      alert("관리자 계정 생성 완료! 샘플 데이터도 함께 업로드되었습니다.");
    } catch (e) {
      console.error("Setup error:", e.code, e.message);
      if (e.code === "auth/email-already-in-use") setSetupErr("이미 사용 중인 이메일입니다. 로그인 탭에서 로그인해주세요.");else if (e.code === "auth/weak-password") setSetupErr("비밀번호가 너무 단순합니다. 6자 이상으로 입력해주세요.");else setSetupErr("생성 실패: " + e.message);
    } finally {
      setLoading(false);
    }
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "linear-gradient(135deg,#0f172a 0%,#1e3a5f 50%,#0f172a 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
      fontFamily: "'Noto Sans KR','Apple SD Gothic Neo',sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      maxWidth: 420
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      background: "#f59e0b",
      borderRadius: 14,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 24
    }
  }, "\uD83C\uDFE2"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff",
      fontWeight: 900,
      fontSize: 24,
      letterSpacing: "-0.5px"
    }
  }, "\uB354\uCC28\uB3CC HR"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#475569",
      fontSize: 11
    }
  }, "Firebase \uC2E4\uC2DC\uAC04 \uC778\uC0AC\uAD00\uB9AC \uC2DC\uC2A4\uD15C"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "4px 12px",
      background: "#1e293b",
      borderRadius: 99
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "#10b981"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#94a3b8",
      fontSize: 11
    }
  }, "Firebase \uC5F0\uB3D9\uB428 \xB7 \uC2E4\uC2DC\uAC04 \uB3D9\uAE30\uD654"))), !showSetup ? /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20,
      fontWeight: 800,
      fontSize: 16,
      color: "#0f172a"
    }
  }, "\uB85C\uADF8\uC778"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      fontSize: 11,
      fontWeight: 700,
      color: "#64748b",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      marginBottom: 5
    }
  }, "\uC774\uBA54\uC77C"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    placeholder: "\uC774\uBA54\uC77C \uC8FC\uC18C",
    value: email,
    onChange: e => setEmail(e.target.value),
    onKeyDown: handleKeyDown,
    style: {
      width: "100%",
      padding: "9px 12px",
      borderRadius: 8,
      fontSize: 13,
      border: "1.5px solid #e2e8f0",
      outline: "none",
      background: "#fff",
      color: "#0f172a",
      boxSizing: "border-box"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: "block",
      fontSize: 11,
      fontWeight: 700,
      color: "#64748b",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      marginBottom: 5
    }
  }, "\uBE44\uBC00\uBC88\uD638"), /*#__PURE__*/React.createElement("input", {
    type: "password",
    placeholder: "\uBE44\uBC00\uBC88\uD638",
    value: pw,
    onChange: e => setPw(e.target.value),
    onKeyDown: handleKeyDown,
    style: {
      width: "100%",
      padding: "9px 12px",
      borderRadius: 8,
      fontSize: 13,
      border: "1.5px solid #e2e8f0",
      outline: "none",
      background: "#fff",
      color: "#0f172a",
      boxSizing: "border-box"
    }
  })), err && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#ef4444",
      fontSize: 12,
      marginBottom: 12,
      padding: "8px 12px",
      background: "#fee2e2",
      borderRadius: 6
    }
  }, err), /*#__PURE__*/React.createElement("button", {
    onClick: handleLogin,
    disabled: loading,
    style: {
      width: "100%",
      padding: "13px",
      background: loading ? "#94a3b8" : "#f59e0b",
      color: "#fff",
      border: "none",
      borderRadius: 8,
      fontWeight: 700,
      fontSize: 15,
      cursor: loading ? "not-allowed" : "pointer",
      marginBottom: 12,
      transition: "background 0.2s"
    }
  }, loading ? "⏳ 로그인 중..." : "로그인"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowSetup(true),
    style: {
      background: "none",
      border: "none",
      color: "#94a3b8",
      fontSize: 12,
      cursor: "pointer",
      textDecoration: "underline"
    }
  }, "\uCC98\uC74C \uC0AC\uC6A9\uD558\uC2DC\uB098\uC694? \uAD00\uB9AC\uC790 \uACC4\uC815 \uB9CC\uB4E4\uAE30")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      padding: "10px 12px",
      background: "#f0f9ff",
      borderRadius: 8,
      fontSize: 11,
      color: "#0369a1",
      lineHeight: 1.6
    }
  }, "\uD83D\uDCA1 \uACC4\uC815\uC774 \uC5C6\uC73C\uC2DC\uBA74 \uC704 \"\uAD00\uB9AC\uC790 \uACC4\uC815 \uB9CC\uB4E4\uAE30\"\uB97C \uB20C\uB7EC \uBA3C\uC800 \uACC4\uC815\uC744 \uC0DD\uC131\uD558\uC138\uC694.", /*#__PURE__*/React.createElement("br", null), "\uACC4\uC815 \uC0DD\uC131 \uD6C4 \uC774\uBA54\uC77C/\uBE44\uBC00\uBC88\uD638\uB85C \uB85C\uADF8\uC778\uD558\uC138\uC694.")) : /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 6,
      fontWeight: 800,
      fontSize: 16,
      color: "#0f172a"
    }
  }, "\uD83D\uDD27 \uCD5C\uCD08 \uC124\uC815"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#64748b",
      marginBottom: 20
    }
  }, "\uAD00\uB9AC\uC790 \uACC4\uC815\uC744 \uB9CC\uB4E4\uACE0 \uC0D8\uD50C \uB370\uC774\uD130\uB97C \uC5C5\uB85C\uB4DC\uD569\uB2C8\uB2E4."), /*#__PURE__*/React.createElement(InputField, {
    label: "\uAD00\uB9AC\uC790 \uC774\uBA54\uC77C",
    value: setupForm.email,
    onChange: e => setSetupForm(p => ({
      ...p,
      email: e.target.value
    })),
    placeholder: "admin@thechadol.hr",
    type: "email"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uBE44\uBC00\uBC88\uD638 (6\uC790 \uC774\uC0C1)",
    value: setupForm.pw,
    onChange: e => setSetupForm(p => ({
      ...p,
      pw: e.target.value
    })),
    type: "password",
    placeholder: "\uBE44\uBC00\uBC88\uD638"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uBE44\uBC00\uBC88\uD638 \uD655\uC778",
    value: setupForm.pwConfirm,
    onChange: e => setSetupForm(p => ({
      ...p,
      pwConfirm: e.target.value
    })),
    type: "password",
    placeholder: "\uBE44\uBC00\uBC88\uD638 \uC7AC\uC785\uB825"
  }), setupErr && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#ef4444",
      fontSize: 12,
      marginBottom: 12,
      padding: "8px 12px",
      background: "#fee2e2",
      borderRadius: 6
    }
  }, setupErr), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: handleSetup,
    disabled: loading,
    style: {
      flex: 1,
      padding: "11px"
    }
  }, loading ? "처리 중..." : "계정 생성 & 시작"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowSetup(false),
    variant: "secondary"
  }, "\uCDE8\uC18C")))));
}

// 최초 샘플 데이터 Firestore 업로드
async function seedInitialData(db) {
  const batch = db.batch();
  INIT_EMPLOYEES.forEach(e => {
    const {
      id,
      ...r
    } = e;
    batch.set(db.collection("employees").doc(String(id)), r);
  });
  INIT_LEAVES.forEach(e => {
    const {
      id,
      ...r
    } = e;
    batch.set(db.collection("leaves").doc(String(id)), r);
  });
  INIT_ATTENDANCE.forEach(e => {
    const {
      id,
      ...r
    } = e;
    batch.set(db.collection("attendance").doc(String(id)), r);
  });
  INIT_SALARY.forEach(e => {
    const {
      id,
      ...r
    } = e;
    batch.set(db.collection("salary").doc(String(id)), r);
  });
  INIT_NOTICES.forEach(e => {
    const {
      id,
      ...r
    } = e;
    batch.set(db.collection("notices").doc(String(id)), r);
  });
  batch.set(db.collection("settings").doc("org"), INIT_SETTINGS);
  await batch.commit();
}

// EmployeeList에서 직원 추가 시 Firebase Auth로 계정 생성
// ⚡ 핵심: 별도 Secondary App으로 생성 → 관리자 세션 유지
async function createFirebaseAccount(db, auth, empId, loginId, email, role) {
  const password = "Thechadol1234!";
  const userEmail = email || `${loginId}@thechadol.hr`;

  // Secondary Firebase App 인스턴스 생성 (관리자 세션에 영향 없음)
  const secondaryAppName = "secondary-" + Date.now();
  const firebaseConfig = {
    apiKey: "AIzaSyATOyD8S45in88mcH7rUvssQ71EItq6eyk",
    authDomain: "thechadol.firebaseapp.com",
    projectId: "thechadol",
    storageBucket: "thechadol.firebasestorage.app",
    messagingSenderId: "739167398117",
    appId: "1:739167398117:web:144596d065118208bccc0c"
  };
  let secondaryApp = null;
  try {
    secondaryApp = firebase.initializeApp(firebaseConfig, secondaryAppName);
    const secondaryAuth = secondaryApp.auth();

    // Secondary 앱으로 계정 생성 (관리자 로그인 유지됨)
    const cred = await secondaryAuth.createUserWithEmailAndPassword(userEmail, password);
    const uid = cred.user.uid;

    // Secondary 앱 즉시 로그아웃 & 삭제
    await secondaryAuth.signOut();
    await secondaryApp.delete();
    secondaryApp = null;

    // Firestore에 프로필 저장
    await db.collection("userProfiles").doc(uid).set({
      loginId,
      email: userEmail,
      empId,
      role,
      active: true,
      createdAt: new Date().toISOString().slice(0, 10),
      lastLogin: "-"
    });
    return {
      uid,
      loginId,
      email: userEmail,
      password
    };
  } catch (e) {
    // 정리
    if (secondaryApp) {
      try {
        await secondaryApp.delete();
      } catch (err) {}
    }
    throw e;
  }
}

/* ═══════════════════════ DASHBOARD ═══════════════════════ */
function Dashboard({
  employees,
  leaves,
  attendance,
  salary,
  currentUser
}) {
  const isAdmin = currentUser.role === "admin";
  const activeEmps = employees.filter(e => e.status === "재직" || e.status === "휴직");
  const retiredEmps = employees.filter(e => e.status === "퇴직");
  const pendingLeaves = leaves.filter(l => l.status === "대기").length;
  const todayAtt = attendance.filter(a => a.date === todayStr);
  const totalPayroll = salary.filter(s => s.month === "2026-02").reduce((sum, s) => sum + s.netPay, 0);
  const monthlyPayroll = ["2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02"].map(m => ({
    name: m.slice(5) + "월",
    금액: salary.filter(s => s.month === m).reduce((sum, s) => sum + s.netPay, 0) / 10000
  }));
  const deptData = Object.entries(activeEmps.reduce((acc, e) => {
    acc[e.dept] = (acc[e.dept] || 0) + 1;
    return acc;
  }, {})).map(([name, value]) => ({
    name,
    value
  }));
  const recentLeaves = [...leaves].sort((a, b) => b.appliedAt.localeCompare(a.appliedAt)).slice(0, 4);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 22,
      fontWeight: 900,
      fontSize: 22,
      color: "#0f172a",
      letterSpacing: "-0.5px"
    }
  }, "\uC548\uB155\uD558\uC138\uC694, ", currentUser.name, "\uB2D8 \uD83D\uDC4B", /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 400,
      color: "#94a3b8",
      marginTop: 4
    }
  }, new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  }))), isAdmin ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 14,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    icon: "\uD83D\uDC65",
    label: "\uC7AC\uC9C1 \uC9C1\uC6D0",
    value: activeEmps.length + "명",
    color: "#3b82f6",
    sub: `퇴직 ${retiredEmps.length}명 포함 총 ${employees.length}명`
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: "\u23F3",
    label: "\uC5F0\uCC28 \uB300\uAE30",
    value: pendingLeaves + "건",
    color: "#f59e0b",
    sub: "\uC2B9\uC778 \uD544\uC694"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: "\uD83D\uDCCD",
    label: "\uC624\uB298 \uCD9C\uADFC",
    value: todayAtt.length + "명",
    color: "#10b981",
    sub: todayStr
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: "\uD83D\uDCB0",
    label: "2\uC6D4 \uAE09\uC5EC \uD569\uACC4",
    value: (totalPayroll / 10000).toFixed(0) + "만",
    color: "#8b5cf6",
    sub: "\uC9C0\uAE09 \uC644\uB8CC"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "2fr 1fr",
      gap: 18,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      color: "#0f172a",
      marginBottom: 16
    }
  }, "\uC6D4\uBCC4 \uAE09\uC5EC \uC9C0\uAE09\uC561 (\uB9CC\uC6D0)"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 180
  }, /*#__PURE__*/React.createElement(BarChart, {
    data: monthlyPayroll,
    barSize: 20
  }, /*#__PURE__*/React.createElement(XAxis, {
    dataKey: "name",
    tick: {
      fontSize: 11,
      fill: "#94a3b8"
    },
    axisLine: false,
    tickLine: false
  }), /*#__PURE__*/React.createElement(YAxis, {
    tick: {
      fontSize: 11,
      fill: "#94a3b8"
    },
    axisLine: false,
    tickLine: false
  }), /*#__PURE__*/React.createElement(Tooltip, {
    contentStyle: {
      borderRadius: 8,
      border: "none",
      fontSize: 12
    },
    formatter: v => [v.toFixed(0) + "만원", "급여"]
  }), /*#__PURE__*/React.createElement(Bar, {
    dataKey: "\uAE08\uC561",
    fill: "#f59e0b",
    radius: [5, 5, 0, 0]
  })))), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      color: "#0f172a",
      marginBottom: 16
    }
  }, "\uBD80\uC11C\uBCC4 \uC778\uC6D0"), /*#__PURE__*/React.createElement(ResponsiveContainer, {
    width: "100%",
    height: 180
  }, /*#__PURE__*/React.createElement(PieChart, null, /*#__PURE__*/React.createElement(Pie, {
    data: deptData,
    dataKey: "value",
    nameKey: "name",
    cx: "50%",
    cy: "45%",
    outerRadius: 60,
    paddingAngle: 3
  }, deptData.map(e => /*#__PURE__*/React.createElement(Cell, {
    key: e.name,
    fill: DEPT_COLORS[e.name] || "#cbd5e1"
  }))), /*#__PURE__*/React.createElement(Legend, {
    iconType: "circle",
    iconSize: 9,
    wrapperStyle: {
      fontSize: 11
    }
  }), /*#__PURE__*/React.createElement(Tooltip, {
    contentStyle: {
      borderRadius: 8,
      border: "none",
      fontSize: 12
    }
  }))))), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      color: "#0f172a",
      marginBottom: 14
    }
  }, "\uD83D\uDCCB \uCD5C\uADFC \uC5F0\uCC28 \uC2E0\uCCAD"), recentLeaves.map(l => {
    const emp = employees.find(e => String(e.id) === String(l.empId));
    const st = LEAVE_STATUS[l.status];
    return /*#__PURE__*/React.createElement("div", {
      key: l.id,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 0",
        borderBottom: "1px solid #f8fafc"
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp?.name,
      photo: emp?.photo,
      size: 32
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 13
      }
    }, emp?.name, " ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 400,
        color: "#94a3b8",
        fontSize: 12
      }
    }, "\xB7 ", l.type)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "#94a3b8"
      }
    }, l.startDate, "~", l.endDate, " (", l.days, "\uC77C)")), /*#__PURE__*/React.createElement(Badge, {
      text: l.status,
      bg: st.bg,
      color: st.color
    }));
  }))) : (() => {
    const myEmp = employees.find(e => e.id === currentUser.empId);
    const myYs = getLeaveYearStats(myEmp || {
      joinDate: "",
      autoLeave: false,
      totalLeave: 15
    }, leaves);
    const used = myYs.currentUsed;
    const effectiveTotal = myYs.currentTotal;
    const remaining = myYs.currentRemaining;
    const prevUnused = myYs.prevUnused;
    const myLeaves = leaves.filter(l => String(l.empId) === String(currentUser.empId));
    const myAtt = attendance.filter(a => String(a.empId) === String(currentUser.empId)).slice(0, 5);
    const mySalary = salary.filter(s => String(s.empId) === String(currentUser.empId)).sort((a, b) => b.month.localeCompare(a.month))[0];
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 14,
        marginBottom: 22
      }
    }, /*#__PURE__*/React.createElement(StatCard, {
      icon: "\uD83D\uDDD3\uFE0F",
      label: "\uC794\uC5EC \uC5F0\uCC28",
      value: remaining + "일",
      color: "#10b981",
      sub: `총 ${effectiveTotal}일 중` + (prevUnused > 0 ? ` · 작년미사용 ${prevUnused}일 별도` : "")
    }), /*#__PURE__*/React.createElement(StatCard, {
      icon: "\u2705",
      label: "\uC0AC\uC6A9 \uC5F0\uCC28",
      value: used + "일",
      color: "#f59e0b",
      sub: "\uC62C\uD574 \uC0AC\uC6A9"
    }), /*#__PURE__*/React.createElement(StatCard, {
      icon: "\uD83D\uDCB4",
      label: "\uCD5C\uADFC \uC2E4\uC218\uB839\uC561",
      value: mySalary ? (mySalary.netPay / 10000).toFixed(1) + "만" : "—",
      color: "#3b82f6",
      sub: mySalary?.month || ""
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 18
      }
    }, /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 14,
        marginBottom: 14
      }
    }, "\uB0B4 \uC5F0\uCC28 \uD604\uD669"), prevUnused > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "#92400e",
        background: "#fef3c7",
        borderRadius: 8,
        padding: "8px 10px",
        marginBottom: 12
      }
    }, "\uD83D\uDCCC \uC791\uB144 \uBBF8\uC0AC\uC6A9 \uC5F0\uCC28 ", prevUnused, "\uC77C (\uCC38\uACE0\uC6A9, \uC62C\ud574 \uC5F0\uCC28\uC5D0 \ud569\uc0b0\ub418\uc9c0 \uc54a\uc73c\uba70 \uc0ac\uc6a9\ud560 \uc218 \uc5c6\uc74c)"), myLeaves.slice(0, 5).map(l => {
      const st = LEAVE_STATUS[l.status];
      return /*#__PURE__*/React.createElement("div", {
        key: l.id,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 0",
          borderBottom: "1px solid #f8fafc"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontWeight: 700,
          fontSize: 13
        }
      }, l.type, " ", /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 400,
          color: "#94a3b8",
          fontSize: 12
        }
      }, "\xB7 ", l.days, "\uC77C")), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "#94a3b8"
        }
      }, l.startDate, "~", l.endDate)), /*#__PURE__*/React.createElement(Badge, {
        text: l.status,
        bg: st.bg,
        color: st.color
      }));
    })), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: 20
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 14,
        marginBottom: 14
      }
    }, "\uCD5C\uADFC \uCD9C\uD1F4\uADFC"), myAtt.map(a => {
      const sc = STATUS_COLORS[a.status] || "#64748b";
      return /*#__PURE__*/React.createElement("div", {
        key: a.id,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 0",
          borderBottom: "1px solid #f8fafc"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontWeight: 700,
          fontSize: 13
        }
      }, a.date), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: "#94a3b8"
        }
      }, "\uCD9C\uADFC ", a.clockIn, " \xB7 \uD1F4\uADFC ", a.clockOut || "—")), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 700,
          color: sc,
          background: sc + "22",
          padding: "2px 8px",
          borderRadius: 99
        }
      }, a.status));
    }))));
  })());
}

/* ═══════════════════════ EMPLOYEE DETAIL MODAL ═══════════════════════ */
function EmployeeDetail({
  emp,
  isAdmin,
  onClose,
  onSave,
  leaves,
  settings
}) {
  const [data, setData] = useState(JSON.parse(JSON.stringify(emp)));
  const [tab, setTab] = useState("기본정보");
  const photoRef = useRef();
  const docRef = useRef();
  const tabs = ["기본정보", "경력", "학력", "자격증", "긴급연락처", "서류함"];
  if (isAdmin) tabs.push("급여정보", "메모");
  const upd = (k, v) => setData(p => ({
    ...p,
    [k]: v
  }));
  const updNested = (k, sk, v) => setData(p => ({
    ...p,
    [k]: {
      ...p[k],
      [sk]: v
    }
  }));
  const G2 = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12
  };
  const addCareer = () => setData(p => ({
    ...p,
    career: [...p.career, {
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      desc: ""
    }]
  }));
  const updCareer = (i, k, v) => setData(p => {
    const c = [...p.career];
    c[i] = {
      ...c[i],
      [k]: v
    };
    return {
      ...p,
      career: c
    };
  });
  const delCareer = i => setData(p => ({
    ...p,
    career: p.career.filter((_, idx) => idx !== i)
  }));
  const addEdu = () => setData(p => ({
    ...p,
    education: [...p.education, {
      school: "",
      major: "",
      degree: "",
      graduateDate: ""
    }]
  }));
  const updEdu = (i, k, v) => setData(p => {
    const e = [...p.education];
    e[i] = {
      ...e[i],
      [k]: v
    };
    return {
      ...p,
      education: e
    };
  });
  const delEdu = i => setData(p => ({
    ...p,
    education: p.education.filter((_, idx) => idx !== i)
  }));
  const addCert = () => setData(p => ({
    ...p,
    certifications: [...p.certifications, {
      name: "",
      issuer: "",
      date: ""
    }]
  }));
  const updCert = (i, k, v) => setData(p => {
    const c = [...p.certifications];
    c[i] = {
      ...c[i],
      [k]: v
    };
    return {
      ...p,
      certifications: c
    };
  });
  const delCert = i => setData(p => ({
    ...p,
    certifications: p.certifications.filter((_, idx) => idx !== i)
  }));
  const ro = !isAdmin;
  // Dynamic options from settings
  const depts = (settings?.depts || []).sort((a, b) => a.order - b.order).map(d => d.name);
  const ranks = (settings?.ranks || []).sort((a, b) => a.order - b.order).map(r => r.name);
  const employTypes = (settings?.employTypes || []).sort((a, b) => a.order - b.order).map(e => e.name);
  function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("사진 파일은 2MB 이하로 업로드해 주세요.");
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => upd("photo", ev.target.result);
    reader.readAsDataURL(file);
  }
  function handleDocUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("서류 파일은 5MB 이하로 업로드해 주세요.");
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      const newDoc = {
        id: Date.now(),
        name: file.name,
        type: file.type,
        size: file.size,
        data: ev.target.result,
        uploadedAt: new Date().toISOString().slice(0, 10)
      };
      setData(p => ({
        ...p,
        documents: [...(p.documents || []), newDoc]
      }));
    };
    reader.readAsDataURL(file);
  }
  function delDoc(id) {
    setData(p => ({
      ...p,
      documents: (p.documents || []).filter(d => d.id !== id)
    }));
  }
  function downloadDoc(doc) {
    const a = document.createElement("a");
    a.href = doc.data;
    a.download = doc.name;
    a.click();
  }
  const ys = getLeaveYearStats(data, leaves);
  const used = ys.currentUsed;
  const remaining = ys.currentRemaining;
  return /*#__PURE__*/React.createElement(Modal, {
    title: "\uC9C1\uC6D0 \uC0C1\uC138 \uC815\uBCF4",
    onClose: onClose,
    wide: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "0 0 20px 0",
      borderBottom: "1px solid #f1f5f9",
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, data.photo ? /*#__PURE__*/React.createElement("img", {
    src: data.photo,
    alt: data.name,
    style: {
      width: 72,
      height: 72,
      borderRadius: "50%",
      objectFit: "cover",
      border: "3px solid #f59e0b"
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: "50%",
      background: avatarColor(data.name),
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 30,
      fontWeight: 900,
      color: "#fff",
      border: "3px solid #f59e0b"
    }
  }, data.name?.slice(0, 1)), !ro && /*#__PURE__*/React.createElement("button", {
    onClick: () => photoRef.current.click(),
    style: {
      position: "absolute",
      bottom: 0,
      right: 0,
      width: 24,
      height: 24,
      borderRadius: "50%",
      background: "#f59e0b",
      border: "2px solid #fff",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 12
    }
  }, "\uD83D\uDCF7"), /*#__PURE__*/React.createElement("input", {
    ref: photoRef,
    type: "file",
    accept: "image/*",
    onChange: handlePhotoUpload,
    style: {
      display: "none"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 20,
      color: "#0f172a"
    }
  }, data.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "#64748b"
    }
  }, data.dept, " \xB7 ", data.position, " \xB7 ", data.rank), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      display: "flex",
      gap: 6,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    text: data.employType,
    bg: "#f1f5f9",
    color: "#334155"
  }), /*#__PURE__*/React.createElement(Badge, {
    text: data.status,
    bg: data.status === "재직" ? "#d1fae5" : data.status === "퇴직" ? "#fee2e2" : "#fef3c7",
    color: data.status === "재직" ? "#065f46" : data.status === "퇴직" ? "#991b1b" : "#92400e"
  }), /*#__PURE__*/React.createElement(Badge, {
    text: `잔여연차 ${remaining}일`,
    bg: remaining < 3 ? "#fee2e2" : "#eff6ff",
    color: remaining < 3 ? "#991b1b" : "#1d4ed8"
  }), ys.prevUnused > 0 && /*#__PURE__*/React.createElement(Badge, {
    text: `작년미사용 ${ys.prevUnused}일(참고)`,
    bg: "#fef3c7",
    color: "#92400e"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      marginBottom: 20,
      flexWrap: "wrap"
    }
  }, tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setTab(t),
    style: {
      padding: "6px 14px",
      borderRadius: 8,
      border: "none",
      background: tab === t ? "#0f172a" : "#f1f5f9",
      color: tab === t ? "#fff" : "#64748b",
      fontWeight: 700,
      fontSize: 12,
      cursor: "pointer"
    }
  }, t))), tab === "기본정보" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC774\uB984",
    value: data.name,
    onChange: e => upd("name", e.target.value),
    disabled: ro
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0DD\uB144\uC6D4\uC77C",
    value: data.birthDate,
    onChange: e => upd("birthDate", e.target.value),
    type: "date",
    disabled: ro
  })), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC131\uBCC4",
    value: data.gender,
    onChange: e => upd("gender", e.target.value),
    options: ["남", "여"]
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC5F0\uB77D\uCC98",
    value: data.phone,
    onChange: e => upd("phone", e.target.value),
    disabled: ro
  })), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC774\uBA54\uC77C",
    value: data.email,
    onChange: e => upd("email", e.target.value),
    disabled: ro
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC8FC\uC18C",
    value: data.address,
    onChange: e => upd("address", e.target.value),
    disabled: ro
  })), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(SelectField, {
    label: "\uBD80\uC11C",
    value: data.dept,
    onChange: e => upd("dept", e.target.value),
    options: depts.length ? depts : ["운영", "주방", "홀서빙", "배달", "관리"]
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC9C1\uC704/\uC9C1\uCC45",
    value: data.position,
    onChange: e => upd("position", e.target.value),
    disabled: ro
  })), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC9C1\uAE09",
    value: data.rank,
    onChange: e => upd("rank", e.target.value),
    options: ranks.length ? ranks : ["대표", "부장", "과장", "대리", "주임", "사원"]
  }), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uACE0\uC6A9\uD615\uD0DC",
    value: data.employType,
    onChange: e => upd("employType", e.target.value),
    options: employTypes.length ? employTypes : ["정규직", "계약직", "파트타임", "인턴"]
  })), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC785\uC0AC\uC77C",
    value: data.joinDate,
    onChange: e => upd("joinDate", e.target.value),
    type: "date",
    disabled: ro
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uCD1D \uC5F0\uCC28 \uC77C\uC218",
    value: data.totalLeave,
    onChange: e => upd("totalLeave", Number(e.target.value)),
    type: "number",
    disabled: ro
  })), (() => {
    const auto = calcAutoLeave(data.joinDate);
    const isAuto = data.autoLeave !== false;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "14px",
        background: "#f0fdf4",
        borderRadius: 10,
        border: "1px solid #bbf7d0",
        marginTop: 4,
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 12,
        color: "#065f46"
      }
    }, "\uD83D\uDCC5 \uC5F0\uCC28 \uC790\uB3D9 \uACC4\uC0B0 (\uADFC\uB85C\uAE30\uC900\uBC95 \uC81C60\uC870)"), !ro && /*#__PURE__*/React.createElement("label", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        cursor: "pointer",
        fontSize: 12,
        fontWeight: 600,
        color: "#065f46"
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: () => upd("autoLeave", !isAuto),
      style: {
        width: 38,
        height: 20,
        borderRadius: 99,
        background: isAuto ? "#10b981" : "#cbd5e1",
        position: "relative",
        transition: "background 0.2s",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        top: 2,
        left: isAuto ? 18 : 2,
        width: 16,
        height: 16,
        borderRadius: "50%",
        background: "#fff",
        transition: "left 0.2s",
        boxShadow: "0 1px 3px rgba(0,0,0,0.2)"
      }
    })), isAuto ? "자동" : "수동")), isAuto ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 8,
        marginBottom: 10
      }
    }, [{
      label: "근속연수",
      value: `${auto.years}년 ${auto.months}개월`
    }, {
      label: "자동 계산 연차",
      value: `${auto.total}일`,
      highlight: true
    }, {
      label: "잔여 연차",
      value: `${remaining}일`
    }].map(c => /*#__PURE__*/React.createElement("div", {
      key: c.label,
      style: {
        background: c.highlight ? "#dcfce7" : "#f8fafc",
        borderRadius: 8,
        padding: "8px 10px",
        textAlign: "center",
        border: `1px solid ${c.highlight ? "#86efac" : "#e2e8f0"}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 900,
        color: c.highlight ? "#16a34a" : "#0f172a"
      }
    }, c.value), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "#64748b",
        marginTop: 2
      }
    }, c.label)))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "#16a34a",
        background: "#dcfce7",
        padding: "6px 10px",
        borderRadius: 6
      }
    }, "\uD83D\uDCCC ", auto.detail, auto.total === 25 && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 6,
        fontWeight: 700
      }
    }, "\xB7 \uCD5C\uB300 25\uC77C \uB3C4\uB2EC")), ys.prevUnused > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 6,
        fontSize: 11,
        color: "#92400e",
        background: "#fef3c7",
        borderRadius: 6,
        padding: "6px 10px"
      }
    }, "\uD83D\uDCCC \uC791\uB144(\uc804 \ud68c\uacc4\uc5f0\ub3c4) \ubbf8\uc0ac\uc6a9 \uc5f0\ucc28 ", ys.prevUnused, "\uc77c \u2013 \ucc38\uace0\uc6a9\uc73c\ub85c\ub9cc \ud45c\uc2dc\ub418\uba70 \uc62c\ud574 \uc5f0\ucc28\uc5d0 \ud569\uc0b0\ub418\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        fontSize: 10,
        color: "#94a3b8"
      }
    }, "\xB7 1\uB144 \uBBF8\uB9CC: \uC6D4 1\uC77C \uBC1C\uC0DD (\uCD5C\uB300 11\uC77C) \xA0|\xA0 1~2\uB144: 15\uC77C \xA0|\xA0 3~4\uB144: 16\uC77C \xA0|\xA0 5~6\uB144: 17\uC77C \xA0... \xA0\uCD5C\uB300 25\uC77C")) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(InputField, {
      label: "\uC218\uB3D9 \uC5F0\uCC28 \uC77C\uC218",
      value: data.totalLeave,
      onChange: e => upd("totalLeave", Number(e.target.value)),
      type: "number",
      disabled: ro
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "#64748b"
      }
    }, "\u2699\uFE0F \uC790\uB3D9 \uACC4\uC0B0\uC744 \uB044\uACE0 \uC9C1\uC811 \uC5F0\uCC28 \uC77C\uC218\uB97C \uC785\uB825\uD569\uB2C8\uB2E4.")));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px",
      background: "#fef9f0",
      borderRadius: 10,
      border: "1px solid #fde68a",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 12,
      color: "#92400e",
      marginBottom: 10
    }
  }, "\uD83D\uDCE4 \uD1F4\uC9C1 \uCC98\uB9AC"), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uD1F4\uC0AC\uC77C",
    value: data.resignDate,
    onChange: e => upd("resignDate", e.target.value),
    type: "date",
    disabled: ro
  }), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC7AC\uC9C1 \uC0C1\uD0DC",
    value: data.status,
    onChange: e => upd("status", e.target.value),
    options: ["재직", "휴직", "퇴직"]
  })), data.resignDate && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "#92400e"
    }
  }, "\u26A0\uFE0F \uD1F4\uC0AC\uC77C\uC774 \uC124\uC815\uB41C \uACBD\uC6B0 \uC0C1\uD0DC\uB97C \"\uD1F4\uC9C1\"\uC73C\uB85C \uBCC0\uACBD\uD574 \uC8FC\uC138\uC694."))), tab === "경력" && /*#__PURE__*/React.createElement("div", null, data.career.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "#f8fafc",
      borderRadius: 10,
      padding: 14,
      marginBottom: 12,
      border: "1px solid #e8ecf0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 12,
      color: "#64748b"
    }
  }, "\uACBD\uB825 #", i + 1), !ro && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => delCareer(i),
    variant: "danger",
    small: true
  }, "\uC0AD\uC81C")), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uD68C\uC0AC\uBA85",
    value: c.company,
    onChange: e => updCareer(i, "company", e.target.value),
    disabled: ro
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC9C1\uCC45",
    value: c.position,
    onChange: e => updCareer(i, "position", e.target.value),
    disabled: ro
  })), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC785\uC0AC(YYYY-MM)",
    value: c.startDate,
    onChange: e => updCareer(i, "startDate", e.target.value),
    disabled: ro
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uD1F4\uC0AC(YYYY-MM)",
    value: c.endDate,
    onChange: e => updCareer(i, "endDate", e.target.value),
    disabled: ro
  })), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC5C5\uBB34\uB0B4\uC6A9",
    value: c.desc,
    onChange: e => updCareer(i, "desc", e.target.value),
    disabled: ro
  }))), !ro && /*#__PURE__*/React.createElement(Btn, {
    onClick: addCareer,
    variant: "ghost",
    style: {
      width: "100%"
    }
  }, "+ \uACBD\uB825 \uCD94\uAC00")), tab === "학력" && /*#__PURE__*/React.createElement("div", null, data.education.map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "#f8fafc",
      borderRadius: 10,
      padding: 14,
      marginBottom: 12,
      border: "1px solid #e8ecf0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 12,
      color: "#64748b"
    }
  }, "\uD559\uB825 #", i + 1), !ro && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => delEdu(i),
    variant: "danger",
    small: true
  }, "\uC0AD\uC81C")), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uD559\uAD50\uBA85",
    value: e.school,
    onChange: ev => updEdu(i, "school", ev.target.value),
    disabled: ro
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC804\uACF5",
    value: e.major,
    onChange: ev => updEdu(i, "major", ev.target.value),
    disabled: ro
  })), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC878\uC5C5\uAD6C\uBD84",
    value: e.degree,
    onChange: ev => updEdu(i, "degree", ev.target.value),
    options: ["졸업", "재학", "중퇴", "학사", "전문학사", "석사", "박사"]
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC878\uC5C5\uB144\uC6D4(YYYY-MM)",
    value: e.graduateDate,
    onChange: ev => updEdu(i, "graduateDate", ev.target.value),
    disabled: ro
  })))), !ro && /*#__PURE__*/React.createElement(Btn, {
    onClick: addEdu,
    variant: "ghost",
    style: {
      width: "100%"
    }
  }, "+ \uD559\uB825 \uCD94\uAC00")), tab === "자격증" && /*#__PURE__*/React.createElement("div", null, data.certifications.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: "#f8fafc",
      borderRadius: 10,
      padding: 14,
      marginBottom: 12,
      border: "1px solid #e8ecf0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 12,
      color: "#64748b"
    }
  }, "\uC790\uACA9\uC99D #", i + 1), !ro && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => delCert(i),
    variant: "danger",
    small: true
  }, "\uC0AD\uC81C")), /*#__PURE__*/React.createElement("div", {
    style: G2
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC790\uACA9\uC99D\uBA85",
    value: c.name,
    onChange: e => updCert(i, "name", e.target.value),
    disabled: ro
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uBC1C\uAE09\uAE30\uAD00",
    value: c.issuer,
    onChange: e => updCert(i, "issuer", e.target.value),
    disabled: ro
  })), /*#__PURE__*/React.createElement(InputField, {
    label: "\uCDE8\uB4DD\uC77C",
    value: c.date,
    onChange: e => updCert(i, "date", e.target.value),
    type: "date",
    disabled: ro
  }))), !ro && /*#__PURE__*/React.createElement(Btn, {
    onClick: addCert,
    variant: "ghost",
    style: {
      width: "100%"
    }
  }, "+ \uC790\uACA9\uC99D \uCD94\uAC00")), tab === "긴급연락처" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC774\uB984",
    value: data.emergency?.name,
    onChange: e => updNested("emergency", "name", e.target.value),
    disabled: ro
  }), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uAD00\uACC4",
    value: data.emergency?.relation,
    onChange: e => updNested("emergency", "relation", e.target.value),
    options: ["부", "모", "배우자", "형제", "자녀", "기타"]
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC5F0\uB77D\uCC98",
    value: data.emergency?.phone,
    onChange: e => updNested("emergency", "phone", e.target.value),
    disabled: ro
  })), tab === "서류함" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      color: "#0f172a"
    }
  }, "\uCCA8\uBD80 \uC11C\uB958 (", (data.documents || []).length, "\uAC74)"), !ro && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => docRef.current.click(),
    small: true
  }, "\uD83D\uDCCE \uD30C\uC77C \uC5C5\uB85C\uB4DC"), /*#__PURE__*/React.createElement("input", {
    ref: docRef,
    type: "file",
    onChange: handleDocUpload,
    style: {
      display: "none"
    }
  })), (data.documents || []).length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "30px",
      color: "#94a3b8",
      fontSize: 13,
      background: "#f8fafc",
      borderRadius: 10
    }
  }, "\uB4F1\uB85D\uB41C \uC11C\uB958\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.") : (data.documents || []).map(doc => /*#__PURE__*/React.createElement("div", {
    key: doc.id,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 14px",
      background: "#f8fafc",
      borderRadius: 10,
      marginBottom: 8,
      border: "1px solid #e8ecf0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22
    }
  }, doc.type?.includes("pdf") ? "📄" : doc.type?.includes("image") ? "🖼️" : doc.type?.includes("word") ? "📝" : "📎"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, doc.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "#94a3b8"
    }
  }, (doc.size / 1024).toFixed(1), "KB \xB7 ", doc.uploadedAt)), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => downloadDoc(doc),
    variant: "blue",
    small: true
  }, "\uB2E4\uC6B4\uB85C\uB4DC"), !ro && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => delDoc(doc.id),
    variant: "danger",
    small: true
  }, "\uC0AD\uC81C")))), tab === "급여정보" && isAdmin && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(InputField, {
    label: "\uAE30\uBCF8\uAE09 (\uC6D0)",
    value: data.baseSalary,
    onChange: e => upd("baseSalary", Number(e.target.value)),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uACC4\uC88C\uC815\uBCF4",
    value: data.bankAccount,
    onChange: e => upd("bankAccount", e.target.value)
  })), tab === "메모" && isAdmin && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("textarea", {
    value: data.memo,
    onChange: e => upd("memo", e.target.value),
    style: {
      width: "100%",
      minHeight: 140,
      padding: "10px 12px",
      borderRadius: 8,
      border: "1.5px solid #e2e8f0",
      fontSize: 13,
      outline: "none",
      resize: "vertical",
      boxSizing: "border-box"
    }
  })), isAdmin && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 20,
      paddingTop: 16,
      borderTop: "1px solid #f1f5f9"
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: () => onSave(data),
    style: {
      flex: 1
    }
  }, "\uC800\uC7A5"), /*#__PURE__*/React.createElement(Btn, {
    onClick: onClose,
    variant: "secondary"
  }, "\uCDE8\uC18C")));
}

/* ═══════════════════════ EMPLOYEE LIST ═══════════════════════ */
function EmployeeList({
  employees,
  setEmployees,
  leaves,
  currentUser,
  accounts,
  setAccounts,
  settings,
  db,
  auth
}) {
  const isAdmin = currentUser.role === "admin";
  const depts = (settings?.depts || []).sort((a, b) => a.order - b.order).map(d => d.name);
  const ranks = (settings?.ranks || []).sort((a, b) => a.order - b.order).map(r => r.name);
  const employTypes = (settings?.employTypes || []).sort((a, b) => a.order - b.order).map(e => e.name);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("재직");
  const [showAdd, setShowAdd] = useState(false);
  const [newEmp, setNewEmp] = useState({
    name: "",
    dept: depts[0] || "운영",
    position: "",
    rank: ranks[ranks.length - 1] || "사원",
    employType: employTypes[0] || "정규직",
    joinDate: "",
    resignDate: "",
    phone: "",
    email: "",
    address: "",
    birthDate: "",
    gender: "남",
    totalLeave: 15,
    baseSalary: 0,
    career: [],
    education: [],
    certifications: [],
    emergency: {
      name: "",
      relation: "부",
      phone: ""
    },
    bankAccount: "",
    memo: "",
    status: "재직",
    role: "employee",
    photo: null,
    documents: []
  });
  const filtered = employees.filter(e => {
    const ms = e.name.includes(search) || e.dept.includes(search) || e.position.includes(search);
    const mst = statusFilter === "전체" || e.status === statusFilter;
    const acc = isAdmin || e.id === currentUser.empId;
    return ms && mst && acc;
  });
  function saveEmployee(data) {
    setEmployees(prev => prev.map(e => e.id === data.id ? data : e));
    setSelected(null);
  }
  async function addEmployee() {
    if (!newEmp.name || !newEmp.joinDate) return alert("이름과 입사일을 입력해주세요.");
    const newId = Date.now();
    // 직원 Firestore에 추가
    await setEmployees(prev => [...prev, {
      ...newEmp,
      id: newId,
      totalLeave: Number(newEmp.totalLeave)
    }]);
    // Firebase Auth 계정 생성
    const empNums = accounts.map(a => parseInt((a.loginId || "").replace(/\D/g, ""))).filter(n => !isNaN(n));
    const nextNum = empNums.length > 0 ? Math.max(...empNums) + 1 : 1;
    const loginId = `emp${String(nextNum).padStart(3, "0")}`;
    const empEmail = newEmp.email || `${loginId}@thechadol.hr`;
    const initPw = "Thechadol1234!";
    try {
      const result = await createFirebaseAccount(db, auth, newId, loginId, empEmail, newEmp.role || "employee");
      alert("직원 및 계정 추가 완료! 이메일: " + result.email + " / 초기 비밀번호: " + result.password + " (직원에게 전달 후 변경 안내)");
    } catch (e) {
      alert("직원 추가 완료! 계정 자동 생성 실패 - 관리자가 Firebase Console에서 수동으로 계정을 생성해주세요.");
    }
    setShowAdd(false);
  }
  function deleteEmployee(id) {
    if (!confirm("정말 삭제하시겠습니까?")) return;
    setEmployees(prev => prev.filter(e => e.id !== id));
  }
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a"
    }
  }, "\uC9C1\uC6D0 \uAD00\uB9AC"), isAdmin && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowAdd(true)
  }, "+ \uC9C1\uC6D0 \uCD94\uAC00")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginBottom: 16,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: search,
    onChange: e => setSearch(e.target.value),
    placeholder: "\uC774\uB984\xB7\uBD80\uC11C\xB7\uC9C1\uCC45 \uAC80\uC0C9...",
    style: {
      flex: 1,
      minWidth: 180,
      padding: "8px 14px",
      borderRadius: 8,
      border: "1.5px solid #e2e8f0",
      fontSize: 13,
      outline: "none"
    }
  }), ["재직", "퇴직", "전체"].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onClick: () => setStatusFilter(s),
    style: {
      padding: "7px 14px",
      borderRadius: 8,
      border: `1.5px solid ${statusFilter === s ? "#f59e0b" : "#e2e8f0"}`,
      background: statusFilter === s ? "#fef3c7" : "#fff",
      color: statusFilter === s ? "#92400e" : "#64748b",
      fontWeight: 700,
      fontSize: 12,
      cursor: "pointer"
    }
  }, s, " ", s !== "전체" && `(${employees.filter(e => e.status === s).length})`))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))",
      gap: 14
    }
  }, filtered.map(emp => {
    const ys = getLeaveYearStats(emp, leaves);
    const used = ys.currentUsed;
    const effectiveTotal = ys.currentTotal;
    const remaining = ys.currentRemaining;
    const prevUnused = ys.prevUnused;
    const pct = Math.min(used / effectiveTotal * 100, 100);
    const autoInfo = calcAutoLeave(emp.joinDate);
    return /*#__PURE__*/React.createElement(Card, {
      key: emp.id,
      style: {
        padding: 18,
        opacity: emp.status === "퇴직" ? 0.75 : 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp.name,
      photo: emp.photo,
      size: 48
    }), emp.status === "퇴직" && /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        inset: 0,
        borderRadius: "50%",
        background: "rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 10,
        color: "#fff",
        fontWeight: 700
      }
    }, "\uD1F4\uC9C1")), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 800,
        fontSize: 15,
        color: "#0f172a"
      }
    }, emp.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "#64748b",
        marginTop: 1
      }
    }, emp.dept, " \xB7 ", emp.position)), /*#__PURE__*/React.createElement(Badge, {
      text: emp.employType,
      bg: "#f1f5f9",
      color: "#334155"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 6,
        display: "flex",
        alignItems: "center",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        padding: "1px 6px",
        borderRadius: 99,
        background: emp.autoLeave !== false ? "#dcfce7" : "#f1f5f9",
        color: emp.autoLeave !== false ? "#16a34a" : "#64748b",
        fontWeight: 700
      }
    }, emp.autoLeave !== false ? `🤖 자동 ${effectiveTotal}일` : `✏️ 수동 ${effectiveTotal}일`), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "#94a3b8"
      }
    }, "\uADFC\uC18D ", autoInfo.years, "\uB144 ", autoInfo.months, "\uAC1C\uC6D4"), prevUnused > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: "#92400e",
        background: "#fef3c7",
        borderRadius: 99,
        padding: "1px 6px",
        fontWeight: 700
      }
    }, "\uC791\ub144\ubbf8\uc0ac\uc6a9 ", prevUnused, "\uc77c")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        fontSize: 11,
        color: "#94a3b8",
        marginBottom: 3
      }
    }, /*#__PURE__*/React.createElement("span", null, "\uC0AC\uC6A9 ", used, "/", effectiveTotal, "\uC77C"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 700,
        color: remaining < 3 ? "#ef4444" : "#10b981"
      }
    }, "\uC794\uC5EC ", remaining, "\uC77C")), /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#f1f5f9",
        borderRadius: 99,
        height: 5
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: pct > 80 ? "#ef4444" : "#f59e0b",
        height: "100%",
        borderRadius: 99,
        width: `${pct}%`
      }
    }))), emp.resignDate && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "#ef4444",
        marginTop: 4
      }
    }, "\uD1F4\uC0AC\uC77C: ", emp.resignDate), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        display: "flex",
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      onClick: () => setSelected(emp),
      small: true
    }, "\uC0C1\uC138\uBCF4\uAE30"), isAdmin && /*#__PURE__*/React.createElement(Btn, {
      onClick: () => deleteEmployee(emp.id),
      variant: "danger",
      small: true
    }, "\uC0AD\uC81C")))));
  })), selected && /*#__PURE__*/React.createElement(EmployeeDetail, {
    emp: selected,
    isAdmin: isAdmin,
    onClose: () => setSelected(null),
    onSave: saveEmployee,
    leaves: leaves,
    settings: settings
  }), showAdd && /*#__PURE__*/React.createElement(Modal, {
    title: "\uC9C1\uC6D0 \uCD94\uAC00",
    onClose: () => setShowAdd(false)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC774\uB984*",
    value: newEmp.name,
    onChange: e => setNewEmp(p => ({
      ...p,
      name: e.target.value
    }))
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC785\uC0AC\uC77C*",
    value: newEmp.joinDate,
    onChange: e => setNewEmp(p => ({
      ...p,
      joinDate: e.target.value
    })),
    type: "date"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC5F0\uB77D\uCC98",
    value: newEmp.phone,
    onChange: e => setNewEmp(p => ({
      ...p,
      phone: e.target.value
    }))
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC774\uBA54\uC77C",
    value: newEmp.email,
    onChange: e => setNewEmp(p => ({
      ...p,
      email: e.target.value
    }))
  }), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uBD80\uC11C",
    value: newEmp.dept,
    onChange: e => setNewEmp(p => ({
      ...p,
      dept: e.target.value
    })),
    options: depts
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC9C1\uCC45",
    value: newEmp.position,
    onChange: e => setNewEmp(p => ({
      ...p,
      position: e.target.value
    }))
  }), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC9C1\uAE09",
    value: newEmp.rank,
    onChange: e => setNewEmp(p => ({
      ...p,
      rank: e.target.value
    })),
    options: ranks
  }), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uACE0\uC6A9\uD615\uD0DC",
    value: newEmp.employType,
    onChange: e => setNewEmp(p => ({
      ...p,
      employType: e.target.value
    })),
    options: employTypes
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uAE30\uBCF8\uAE09",
    value: newEmp.baseSalary,
    onChange: e => setNewEmp(p => ({
      ...p,
      baseSalary: Number(e.target.value)
    })),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uCD1D \uC5F0\uCC28",
    value: newEmp.totalLeave,
    onChange: e => setNewEmp(p => ({
      ...p,
      totalLeave: Number(e.target.value)
    })),
    type: "number"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: addEmployee,
    style: {
      flex: 1
    }
  }, "\uCD94\uAC00"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowAdd(false),
    variant: "secondary"
  }, "\uCDE8\uC18C"))));
}

/* ═══════════════════════ LEAVE MANAGEMENT ═══════════════════════ */
function LeaveManagement({
  employees,
  leaves,
  setLeaves,
  currentUser
}) {
  const isAdmin = currentUser.role === "admin";
  const [filter, setFilter] = useState("전체");
  const [showApply, setShowApply] = useState(false);
  const [showAdminInput, setShowAdminInput] = useState(false); // 관리자 직접 입력
  const [editTarget, setEditTarget] = useState(null); // 수정 대상 연차
  const [selEmp, setSelEmp] = useState("전체"); // 직원별 필터
  const [form, setForm] = useState({
    empId: isAdmin ? "" : String(currentUser.empId),
    type: "연차",
    startDate: "",
    endDate: "",
    reason: ""
  });
  const [adminForm, setAdminForm] = useState({
    empId: "",
    type: "연차",
    startDate: "",
    endDate: "",
    days: "",
    reason: "",
    memo: ""
  });

  // 직원 신청 (대기 상태)
  function apply() {
    if (!form.empId || !form.startDate || !form.endDate) return alert("모든 항목을 입력해주세요.");
    const days = form.type === "반차" ? 0.5 : Math.round((new Date(form.endDate) - new Date(form.startDate)) / 86400000) + 1;
    setLeaves(prev => [...prev, {
      id: Date.now(),
      empId: form.empId,
      type: form.type,
      startDate: form.startDate,
      endDate: form.endDate,
      days,
      reason: form.reason,
      status: "대기",
      appliedAt: new Date().toISOString().slice(0, 10),
      inputBy: "employee"
    }]);
    setShowApply(false);
    setForm({
      empId: isAdmin ? "" : String(currentUser.empId),
      type: "연차",
      startDate: "",
      endDate: "",
      reason: ""
    });
  }

  // 관리자 직접 입력 (즉시 승인)
  function adminInput() {
    if (!adminForm.empId || !adminForm.startDate || !adminForm.endDate) return alert("직원, 시작일, 종료일을 입력해주세요.");
    const days = adminForm.days ? Number(adminForm.days) : adminForm.type === "반차" ? 0.5 : Math.round((new Date(adminForm.endDate) - new Date(adminForm.startDate)) / 86400000) + 1;
    const emp = employees.find(e => e.id === Number(adminForm.empId));
    const remaining = getLeaveYearStats(emp || {}, leaves).currentRemaining;
    if (days > remaining) {
      if (!confirm("주의: 잔여 연차(" + remaining + "일)를 초과합니다(" + days + "일). 그래도 입력하시겠습니까?")) return;
    }
    setLeaves(prev => [...prev, {
      id: Date.now(),
      empId: adminForm.empId,
      type: adminForm.type,
      startDate: adminForm.startDate,
      endDate: adminForm.endDate,
      days,
      reason: adminForm.reason,
      memo: adminForm.memo,
      status: "승인",
      appliedAt: new Date().toISOString().slice(0, 10),
      inputBy: "admin"
    }]);
    setShowAdminInput(false);
    setAdminForm({
      empId: "",
      type: "연차",
      startDate: "",
      endDate: "",
      days: "",
      reason: "",
      memo: ""
    });
  }

  // 수정 저장
  function saveEdit() {
    if (!editTarget) return;
    const days = editTarget.days;
    setLeaves(prev => prev.map(l => l.id === editTarget.id ? {
      ...editTarget,
      days: Number(days)
    } : l));
    setEditTarget(null);
  }
  function updateStatus(id, status) {
    setLeaves(prev => prev.map(l => l.id === id ? {
      ...l,
      status
    } : l));
  }
  function deleteLeave(id) {
    if (!confirm("연차 기록을 삭제하시겠습니까?")) return;
    setLeaves(prev => prev.filter(l => l.id !== id));
  }
  const activeEmps = employees.filter(e => e.status === "재직" || e.status === "휴직");
  const visible = leaves.filter(l => {
    const emp = employees.find(e => String(e.id) === String(l.empId));
    // 퇴사 직원: 특정 직원 선택 시에만 표시 (소급 확인용), 기본 전체 목록엔 숨김
    if (isAdmin && selEmp === "전체" && emp?.status === "퇴직") return false;
    if (!isAdmin && String(l.empId) !== String(currentUser.empId)) return false;
    if (isAdmin && selEmp !== "전체" && String(l.empId) !== String(selEmp)) return false;
    return filter === "전체" || l.status === filter;
  }).sort((a, b) => b.appliedAt.localeCompare(a.appliedAt));
  const stats = employees.filter(e => (e.status === "재직" || e.status === "휴직") && (isAdmin || String(e.id) === String(currentUser.empId))).map(emp => {
    const ys = getLeaveYearStats(emp, leaves);
    return {
      emp,
      used: ys.currentUsed,
      total: ys.currentTotal,
      remaining: ys.currentRemaining,
      prevUnused: ys.prevUnused
    };
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a"
    }
  }, "\uC5F0\uCC28 / \uD734\uAC00 \uAD00\uB9AC"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, isAdmin && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowAdminInput(true),
    variant: "success"
  }, "\u270F\uFE0F \uAD00\uB9AC\uC790 \uC9C1\uC811 \uC785\uB825"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowApply(true)
  }, "+ \uC5F0\uCC28 \uC2E0\uCCAD"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
      gap: 12,
      marginBottom: 20
    }
  }, stats.slice(0, isAdmin ? undefined : 1).map(({
    emp,
    used,
    remaining,
    total,
    prevUnused
  }) => {
    const pct = Math.min(used / total * 100, 100);
    return /*#__PURE__*/React.createElement(Card, {
      key: emp.id,
      style: {
        padding: 14,
        cursor: isAdmin ? "pointer" : "default",
        border: isAdmin && selEmp === String(emp.id) ? "2px solid #f59e0b" : "1px solid #e8ecf0"
      },
      onClick: () => isAdmin && setSelEmp(prev => prev === String(emp.id) ? "전체" : String(emp.id))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp.name,
      photo: emp.photo,
      size: 28
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 12
      }
    }, emp.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "#94a3b8"
      }
    }, emp.dept))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        fontSize: 11,
        color: "#64748b",
        marginBottom: 5
      }
    }, /*#__PURE__*/React.createElement("span", null, "\uC0AC\uC6A9 ", used, "\uC77C / \uCD1D ", total, "\uC77C"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 700,
        color: remaining < 3 ? "#ef4444" : "#10b981"
      }
    }, "\uC794\uC5EC ", remaining, "\uC77C")), /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#f1f5f9",
        borderRadius: 99,
        height: 5
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: pct > 80 ? "#ef4444" : "#f59e0b",
        height: "100%",
        borderRadius: 99,
        width: `${pct}%`,
        transition: "width 0.4s"
      }
    })), prevUnused > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 6,
        fontSize: 10,
        color: "#92400e",
        background: "#fef3c7",
        borderRadius: 6,
        padding: "3px 8px",
        fontWeight: 600
      }
    }, "\uC791\ub144\ubbf8\uc0ac\uc6a9 ", prevUnused, "\uc77c (\ucc38\uace0\uc6a9)"), isAdmin && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        display: "flex",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        setAdminForm(p => ({
          ...p,
          empId: String(emp.id)
        }));
        setShowAdminInput(true);
      },
      style: {
        flex: 1,
        padding: "4px",
        borderRadius: 6,
        border: "none",
        background: "#dcfce7",
        color: "#065f46",
        fontSize: 10,
        fontWeight: 700,
        cursor: "pointer"
      }
    }, "\u270F\uFE0F \uC785\uB825")));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 14,
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, ["전체", "대기", "승인", "반려"].map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    onClick: () => setFilter(f),
    style: {
      padding: "6px 14px",
      borderRadius: 8,
      border: `1.5px solid ${filter === f ? "#f59e0b" : "#e2e8f0"}`,
      background: filter === f ? "#fef3c7" : "#fff",
      color: filter === f ? "#92400e" : "#64748b",
      fontWeight: 700,
      fontSize: 12,
      cursor: "pointer"
    }
  }, f, f !== "전체" && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 4
    }
  }, leaves.filter(l => l.status === f && (isAdmin || String(l.empId) === String(currentUser.empId))).length)))), isAdmin && selEmp !== "전체" && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      padding: "4px 12px",
      background: "#fef3c7",
      borderRadius: 99,
      fontSize: 12,
      color: "#92400e",
      fontWeight: 700
    }
  }, "\uD83D\uDC64 ", employees.find(e => e.id === Number(selEmp))?.name, " \uD544\uD130 \uC911", /*#__PURE__*/React.createElement("button", {
    onClick: () => setSelEmp("전체"),
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "#92400e",
      fontWeight: 900,
      fontSize: 14,
      padding: 0,
      lineHeight: 1
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "#94a3b8",
      marginLeft: "auto"
    }
  }, visible.length, "\uAC74")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, visible.length === 0 ? /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: "40px",
      textAlign: "center",
      color: "#94a3b8",
      fontSize: 13
    }
  }, "\uC2E0\uCCAD \uB0B4\uC5ED\uC774 \uC5C6\uC2B5\uB2C8\uB2E4") : visible.map(l => {
    const emp = employees.find(e => String(e.id) === String(l.empId));
    const st = LEAVE_STATUS[l.status];
    return /*#__PURE__*/React.createElement(Card, {
      key: l.id,
      style: {
        padding: "14px 18px",
        display: "flex",
        alignItems: "center",
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp?.name,
      photo: emp?.photo,
      size: 36
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        marginBottom: 3,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 700,
        fontSize: 14
      }
    }, emp?.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        background: "#f1f5f9",
        color: "#64748b",
        padding: "1px 7px",
        borderRadius: 99
      }
    }, l.type), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: "#94a3b8"
      }
    }, emp?.dept), l.inputBy === "admin" && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        background: "#dbeafe",
        color: "#1d4ed8",
        padding: "1px 6px",
        borderRadius: 99,
        fontWeight: 700
      }
    }, "\uAD00\uB9AC\uC790\uC785\uB825")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "#64748b"
      }
    }, "\uD83D\uDCC5 ", l.startDate, " ~ ", l.endDate, " (", /*#__PURE__*/React.createElement("strong", null, l.days, "\uC77C"), ")", l.reason && ` · ${l.reason}`, l.memo && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#94a3b8"
      }
    }, " \xB7 ", l.memo)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "#94a3b8",
        marginTop: 1
      }
    }, "\uC785\uB825: ", l.appliedAt)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 5,
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      text: l.status,
      bg: st.bg,
      color: st.color
    }), isAdmin && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 5
      }
    }, l.status === "대기" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Btn, {
      onClick: () => updateStatus(l.id, "승인"),
      variant: "success",
      small: true
    }, "\uC2B9\uC778"), /*#__PURE__*/React.createElement(Btn, {
      onClick: () => updateStatus(l.id, "반려"),
      variant: "danger",
      small: true
    }, "\uBC18\uB824")), /*#__PURE__*/React.createElement(Btn, {
      onClick: () => setEditTarget({
        ...l
      }),
      variant: "blue",
      small: true
    }, "\uC218\uC815"), /*#__PURE__*/React.createElement(Btn, {
      onClick: () => deleteLeave(l.id),
      variant: "danger",
      small: true
    }, "\uC0AD\uC81C")), !isAdmin && l.status === "대기" && /*#__PURE__*/React.createElement(Btn, {
      onClick: () => deleteLeave(l.id),
      variant: "ghost",
      small: true
    }, "\uCDE8\uC18C")));
  })), showApply && /*#__PURE__*/React.createElement(Modal, {
    title: "\uC5F0\uCC28 \uC2E0\uCCAD",
    onClose: () => setShowApply(false)
  }, isAdmin && /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC9C1\uC6D0 \uC120\uD0DD",
    value: form.empId,
    onChange: e => setForm(p => ({
      ...p,
      empId: e.target.value
    })),
    options: [{
      value: "",
      label: "-- 선택 --"
    }, ...employees.map(e => ({
      value: String(e.id),
      label: `${e.name} (${e.dept})`
    }))]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 14
    }
  }, ["연차", "반차", "병가", "특별휴가"].map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setForm(p => ({
      ...p,
      type: t
    })),
    style: {
      flex: 1,
      padding: "8px",
      borderRadius: 8,
      border: `1.5px solid ${form.type === t ? "#f59e0b" : "#e2e8f0"}`,
      background: form.type === t ? "#fef3c7" : "#fff",
      color: form.type === t ? "#92400e" : "#64748b",
      fontWeight: 700,
      fontSize: 12,
      cursor: "pointer"
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC2DC\uC791\uC77C",
    value: form.startDate,
    onChange: e => setForm(p => ({
      ...p,
      startDate: e.target.value
    })),
    type: "date"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC885\uB8CC\uC77C",
    value: form.endDate,
    onChange: e => setForm(p => ({
      ...p,
      endDate: e.target.value
    })),
    type: "date"
  })), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0AC\uC720",
    value: form.reason,
    onChange: e => setForm(p => ({
      ...p,
      reason: e.target.value
    })),
    placeholder: "\uC120\uD0DD \uC785\uB825"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: apply,
    style: {
      flex: 1
    }
  }, "\uC2E0\uCCAD (\uB300\uAE30)"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowApply(false),
    variant: "secondary"
  }, "\uCDE8\uC18C"))), showAdminInput && /*#__PURE__*/React.createElement(Modal, {
    title: "\u270F\uFE0F \uAD00\uB9AC\uC790 \uC9C1\uC811 \uC5F0\uCC28 \uC785\uB825",
    onClose: () => {
      setShowAdminInput(false);
      setAdminForm({
        empId: "",
        type: "연차",
        startDate: "",
        endDate: "",
        days: "",
        reason: "",
        memo: ""
      });
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "10px 14px",
      background: "#dbeafe",
      borderRadius: 8,
      marginBottom: 16,
      fontSize: 12,
      color: "#1e40af"
    }
  }, "\uD83D\uDCA1 \uAD00\uB9AC\uC790\uAC00 \uC9C1\uC811 \uC785\uB825\uD55C \uC5F0\uCC28\uB294 ", /*#__PURE__*/React.createElement("strong", null, "\uC989\uC2DC \uC2B9\uC778 \uCC98\uB9AC"), "\uB429\uB2C8\uB2E4."), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC9C1\uC6D0 \uC120\uD0DD *",
    value: adminForm.empId,
    onChange: e => setAdminForm(p => ({
      ...p,
      empId: e.target.value
    })),
    options: [{
      value: "",
      label: "-- 직원 선택 --"
    }, ...activeEmps.map(e => {
      const used = calcUsed(e.id, leaves);
      const rem = getEffectiveLeave(e) - used;
      return {
        value: String(e.id),
        label: `${e.name} (${e.dept}) · 잔여 ${rem}일`
      };
    })]
  }), adminForm.empId && (() => {
    const emp = employees.find(e => e.id === Number(adminForm.empId));
    const used = calcUsed(Number(adminForm.empId), leaves);
    const total = getEffectiveLeave(emp || {});
    const rem = total - used;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 8,
        marginBottom: 14
      }
    }, [{
      label: "총 연차",
      val: `${total}일`,
      color: "#3b82f6"
    }, {
      label: "사용",
      val: `${used}일`,
      color: "#f59e0b"
    }, {
      label: "잔여",
      val: `${rem}일`,
      color: rem < 3 ? "#ef4444" : "#10b981"
    }].map(c => /*#__PURE__*/React.createElement("div", {
      key: c.label,
      style: {
        background: "#f8fafc",
        borderRadius: 8,
        padding: "8px",
        textAlign: "center",
        border: "1px solid #e2e8f0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 800,
        fontSize: 16,
        color: c.color
      }
    }, c.val), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "#94a3b8",
        marginTop: 2
      }
    }, c.label))));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 14
    }
  }, ["연차", "반차", "병가", "특별휴가", "공가", "경조사"].map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setAdminForm(p => ({
      ...p,
      type: t
    })),
    style: {
      flex: 1,
      padding: "7px 4px",
      borderRadius: 8,
      border: `1.5px solid ${adminForm.type === t ? "#10b981" : "#e2e8f0"}`,
      background: adminForm.type === t ? "#dcfce7" : "#fff",
      color: adminForm.type === t ? "#065f46" : "#64748b",
      fontWeight: 700,
      fontSize: 11,
      cursor: "pointer"
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC2DC\uC791\uC77C *",
    value: adminForm.startDate,
    onChange: e => setAdminForm(p => ({
      ...p,
      startDate: e.target.value
    })),
    type: "date"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC885\uB8CC\uC77C *",
    value: adminForm.endDate,
    onChange: e => setAdminForm(p => ({
      ...p,
      endDate: e.target.value
    })),
    type: "date"
  })), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0AC\uC6A9 \uC77C\uC218 (\uBE48\uCE78\uC774\uBA74 \uC790\uB3D9\uACC4\uC0B0)",
    value: adminForm.days,
    onChange: e => setAdminForm(p => ({
      ...p,
      days: e.target.value
    })),
    type: "number",
    placeholder: "\uC608: 0.5, 1, 3"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0AC\uC720",
    value: adminForm.reason,
    onChange: e => setAdminForm(p => ({
      ...p,
      reason: e.target.value
    })),
    placeholder: "\uC608: \uAC1C\uC778 \uC0AC\uC815, \uACBD\uC870\uC0AC"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uAD00\uB9AC\uC790 \uBA54\uBAA8 (\uB0B4\uBD80\uC6A9)",
    value: adminForm.memo,
    onChange: e => setAdminForm(p => ({
      ...p,
      memo: e.target.value
    })),
    placeholder: "\uC608: \uC720\uC120 \uC2B9\uC778, \uC18C\uAE09 \uCC98\uB9AC"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: adminInput,
    style: {
      flex: 1,
      background: "#10b981",
      padding: "11px"
    }
  }, "\u2705 \uC989\uC2DC \uC2B9\uC778 \uC800\uC7A5"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => {
      setShowAdminInput(false);
      setAdminForm({
        empId: "",
        type: "연차",
        startDate: "",
        endDate: "",
        days: "",
        reason: "",
        memo: ""
      });
    },
    variant: "secondary"
  }, "\uCDE8\uC18C"))), editTarget && /*#__PURE__*/React.createElement(Modal, {
    title: "\u270F\uFE0F \uC5F0\uCC28 \uAE30\uB85D \uC218\uC815",
    onClose: () => setEditTarget(null)
  }, (() => {
    const emp = employees.find(e => e.id === editTarget.empId);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 14,
        padding: "10px 14px",
        background: "#f8fafc",
        borderRadius: 8,
        display: "flex",
        alignItems: "center",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp?.name,
      photo: emp?.photo,
      size: 32
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 13
      }
    }, emp?.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "#94a3b8"
      }
    }, emp?.dept)));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 14
    }
  }, ["연차", "반차", "병가", "특별휴가", "공가", "경조사"].map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setEditTarget(p => ({
      ...p,
      type: t
    })),
    style: {
      flex: 1,
      padding: "7px 4px",
      borderRadius: 8,
      border: `1.5px solid ${editTarget.type === t ? "#f59e0b" : "#e2e8f0"}`,
      background: editTarget.type === t ? "#fef3c7" : "#fff",
      color: editTarget.type === t ? "#92400e" : "#64748b",
      fontWeight: 700,
      fontSize: 11,
      cursor: "pointer"
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uC2DC\uC791\uC77C",
    value: editTarget.startDate,
    onChange: e => setEditTarget(p => ({
      ...p,
      startDate: e.target.value
    })),
    type: "date"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC885\uB8CC\uC77C",
    value: editTarget.endDate,
    onChange: e => setEditTarget(p => ({
      ...p,
      endDate: e.target.value
    })),
    type: "date"
  })), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0AC\uC6A9 \uC77C\uC218",
    value: editTarget.days,
    onChange: e => setEditTarget(p => ({
      ...p,
      days: e.target.value
    })),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0AC\uC720",
    value: editTarget.reason,
    onChange: e => setEditTarget(p => ({
      ...p,
      reason: e.target.value
    }))
  }), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC0C1\uD0DC",
    value: editTarget.status,
    onChange: e => setEditTarget(p => ({
      ...p,
      status: e.target.value
    })),
    options: ["대기", "승인", "반려"]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: saveEdit,
    style: {
      flex: 1
    }
  }, "\uC800\uC7A5"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setEditTarget(null),
    variant: "secondary"
  }, "\uCDE8\uC18C"))));
}

/* ═══════════════════════ ATTENDANCE ═══════════════════════ */
function AttendanceManagement({
  employees,
  attendance,
  setAttendance,
  currentUser
}) {
  const isAdmin = currentUser.role === "admin";
  const [selDate, setSelDate] = useState(todayStr);
  const [viewEmp, setViewEmp] = useState(isAdmin ? "all" : String(currentUser.empId));
  const [showAdd, setShowAdd] = useState(false);
  const [clockForm, setClockForm] = useState({
    empId: String(currentUser.empId),
    date: todayStr,
    clockIn: "09:00",
    clockOut: "18:00",
    status: "정상"
  });
  function addRecord() {
    setAttendance(prev => [...prev, {
      id: Date.now(),
      ...clockForm,
      empId: Number(clockForm.empId)
    }]);
    setShowAdd(false);
  }
  function deleteRecord(id) {
    setAttendance(prev => prev.filter(a => a.id !== id));
  }
  function clockNow(type) {
    const now = new Date();
    const t = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const empId = currentUser.empId;
    const existing = attendance.find(a => a.empId === empId && a.date === todayStr);
    if (type === "in") {
      if (existing) return alert("이미 오늘 출근 기록이 있습니다.");
      const status = now.getHours() >= 9 && now.getMinutes() > 5 ? "지각" : "정상";
      setAttendance(prev => [...prev, {
        id: Date.now(),
        empId,
        date: todayStr,
        clockIn: t,
        clockOut: "",
        status
      }]);
      alert("출근 체크 완료! (" + t + ")");
    } else {
      if (!existing) return alert("출근 기록이 없습니다.");
      if (existing.clockOut) return alert("이미 퇴근 처리됨.");
      setAttendance(prev => prev.map(a => a.id === existing.id ? {
        ...a,
        clockOut: t
      } : a));
      alert("퇴근 체크 완료! (" + t + ")");
    }
  }
  const dayRecords = attendance.filter(a => a.date === selDate && (viewEmp === "all" || a.empId === Number(viewEmp)));
  const myRecords = attendance.filter(a => a.empId === (isAdmin ? Number(viewEmp) || 1 : currentUser.empId));
  const statusCount = myRecords.reduce((acc, a) => {
    acc[a.status] = (acc[a.status] || 0) + 1;
    return acc;
  }, {});
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a"
    }
  }, "\uADFC\uD0DC \uAD00\uB9AC"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, !isAdmin && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Btn, {
    onClick: () => clockNow("in"),
    variant: "success"
  }, "\uD83D\uDFE2 \uCD9C\uADFC"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => clockNow("out"),
    variant: "secondary"
  }, "\uD83D\uDD34 \uD1F4\uADFC")), isAdmin && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowAdd(true)
  }, "+ \uAE30\uB85D \uCD94\uAC00"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 12,
      marginBottom: 20
    }
  }, [{
    label: "정상",
    color: "#10b981"
  }, {
    label: "지각",
    color: "#f59e0b"
  }, {
    label: "조퇴",
    color: "#f97316"
  }, {
    label: "결근",
    color: "#ef4444"
  }].map(s => /*#__PURE__*/React.createElement(Card, {
    key: s.label,
    style: {
      padding: "14px 16px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 900,
      color: s.color
    }
  }, statusCount[s.label] || 0), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "#94a3b8",
      marginTop: 2
    }
  }, s.label)))), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      marginBottom: 16,
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: selDate,
    onChange: e => setSelDate(e.target.value),
    style: {
      padding: "7px 12px",
      borderRadius: 8,
      border: "1.5px solid #e2e8f0",
      fontSize: 13,
      outline: "none"
    }
  }), isAdmin && /*#__PURE__*/React.createElement("select", {
    value: viewEmp,
    onChange: e => setViewEmp(e.target.value),
    style: {
      padding: "7px 12px",
      borderRadius: 8,
      border: "1.5px solid #e2e8f0",
      fontSize: 13,
      outline: "none"
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "all"
  }, "\uC804\uCCB4"), employees.map(e => /*#__PURE__*/React.createElement("option", {
    key: e.id,
    value: String(e.id)
  }, e.name))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "#94a3b8"
    }
  }, dayRecords.length, "\uAC74")), /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      background: "#f8fafc"
    }
  }, ["직원", "부서", "출근", "퇴근", "근무시간", "상태", isAdmin && "관리"].filter(Boolean).map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      padding: "10px 14px",
      textAlign: "left",
      fontWeight: 700,
      color: "#64748b",
      borderBottom: "1px solid #e2e8f0",
      fontSize: 11
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, dayRecords.length === 0 ? /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 7,
    style: {
      padding: "30px",
      textAlign: "center",
      color: "#94a3b8",
      fontSize: 12
    }
  }, "\uAE30\uB85D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4")) : dayRecords.map(a => {
    const emp = employees.find(e => String(e.id) === String(a.empId));
    const workMin = a.clockIn && a.clockOut ? parseInt(a.clockOut.split(":")[0]) * 60 + parseInt(a.clockOut.split(":")[1]) - (parseInt(a.clockIn.split(":")[0]) * 60 + parseInt(a.clockIn.split(":")[1])) : null;
    const sc = STATUS_COLORS[a.status] || "#64748b";
    return /*#__PURE__*/React.createElement("tr", {
      key: a.id,
      style: {
        borderBottom: "1px solid #f1f5f9"
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "10px 14px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp?.name,
      photo: emp?.photo,
      size: 28
    }), emp?.name)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "10px 14px",
        color: "#64748b"
      }
    }, emp?.dept), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "10px 14px",
        fontWeight: 600
      }
    }, a.clockIn || "—"), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "10px 14px",
        fontWeight: 600
      }
    }, a.clockOut || "—"), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "10px 14px",
        color: "#64748b"
      }
    }, workMin != null ? `${Math.floor(workMin / 60)}h ${workMin % 60}m` : "—"), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "10px 14px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        padding: "2px 9px",
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 700,
        background: sc + "22",
        color: sc
      }
    }, a.status)), isAdmin && /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "10px 14px"
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      onClick: () => deleteRecord(a.id),
      variant: "danger",
      small: true
    }, "\uC0AD\uC81C")));
  })))), showAdd && /*#__PURE__*/React.createElement(Modal, {
    title: "\uADFC\uD0DC \uAE30\uB85D \uCD94\uAC00",
    onClose: () => setShowAdd(false)
  }, /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC9C1\uC6D0",
    value: clockForm.empId,
    onChange: e => setClockForm(p => ({
      ...p,
      empId: e.target.value
    })),
    options: employees.map(e => ({
      value: String(e.id),
      label: `${e.name} (${e.dept})`
    }))
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uB0A0\uC9DC",
    value: clockForm.date,
    onChange: e => setClockForm(p => ({
      ...p,
      date: e.target.value
    })),
    type: "date"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uCD9C\uADFC\uC2DC\uAC04",
    value: clockForm.clockIn,
    onChange: e => setClockForm(p => ({
      ...p,
      clockIn: e.target.value
    })),
    type: "time"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uD1F4\uADFC\uC2DC\uAC04",
    value: clockForm.clockOut,
    onChange: e => setClockForm(p => ({
      ...p,
      clockOut: e.target.value
    })),
    type: "time"
  })), /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC0C1\uD0DC",
    value: clockForm.status,
    onChange: e => setClockForm(p => ({
      ...p,
      status: e.target.value
    })),
    options: ["정상", "지각", "조퇴", "결근", "휴가"]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: addRecord,
    style: {
      flex: 1
    }
  }, "\uC800\uC7A5"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowAdd(false),
    variant: "secondary"
  }, "\uCDE8\uC18C"))));
}

/* ═══════════════════════ SALARY ═══════════════════════ */
function SalaryManagement({
  employees,
  salary,
  setSalary,
  currentUser
}) {
  const isAdmin = currentUser.role === "admin";
  const [selMonth, setSelMonth] = useState("2026-02");
  const [showAdd, setShowAdd] = useState(false);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({
    empId: "",
    baseSalary: 0,
    overtime: 0,
    bonus: 0,
    deductNational: 0,
    deductHealth: 0,
    deductEmployment: 0,
    deductIncomeTax: 0,
    memo: ""
  });
  const calcNet = f => Number(f.baseSalary) + Number(f.overtime) + Number(f.bonus) - (Number(f.deductNational) + Number(f.deductHealth) + Number(f.deductEmployment) + Number(f.deductIncomeTax));
  function autoCalc(b) {
    const n = Number(b);
    return {
      deductNational: Math.round(n * 0.045),
      deductHealth: Math.round(n * 0.03545),
      deductEmployment: Math.round(n * 0.008),
      deductIncomeTax: Math.round(n * 0.018)
    };
  }
  function addSalary() {
    if (!form.empId) return alert("직원을 선택해주세요.");
    setSalary(prev => [...prev, {
      id: Date.now(),
      ...form,
      empId: Number(form.empId),
      month: selMonth,
      netPay: calcNet(form),
      paidAt: new Date().toISOString().slice(0, 10)
    }]);
    setShowAdd(false);
  }
  const monthSalaries = salary.filter(s => s.month === selMonth && (isAdmin || String(s.empId) === String(currentUser.empId)));
  const totalNet = monthSalaries.reduce((s, r) => s + r.netPay, 0);
  const totalGross = monthSalaries.reduce((s, r) => s + r.baseSalary + r.overtime + r.bonus, 0);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a"
    }
  }, "\uAE09\uC5EC \uAD00\uB9AC"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "month",
    value: selMonth,
    onChange: e => setSelMonth(e.target.value),
    style: {
      padding: "7px 12px",
      borderRadius: 8,
      border: "1.5px solid #e2e8f0",
      fontSize: 13,
      outline: "none"
    }
  }), isAdmin && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowAdd(true)
  }, "+ \uAE09\uC5EC \uB4F1\uB85D"))), isAdmin && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 14,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    icon: "\uD83D\uDCB5",
    label: "\uCD1D \uC9C0\uAE09\uC561",
    value: (totalGross / 10000).toFixed(0) + "만원",
    color: "#3b82f6"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: "\uD83E\uDDEE",
    label: "\uCD1D \uACF5\uC81C\uC561",
    value: ((totalGross - totalNet) / 10000).toFixed(0) + "만원",
    color: "#f59e0b"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: "\uD83D\uDCB0",
    label: "\uCD1D \uC2E4\uC218\uB839\uC561",
    value: (totalNet / 10000).toFixed(0) + "만원",
    color: "#10b981"
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      background: "#f8fafc"
    }
  }, (isAdmin ? ["직원", "부서", "기본급", "초과", "지급총액", "공제", "실수령", "지급일", "상세"] : ["월", "기본급", "초과", "공제", "실수령", "지급일"]).map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      padding: "11px 14px",
      textAlign: "left",
      fontWeight: 700,
      color: "#64748b",
      borderBottom: "1px solid #e2e8f0",
      fontSize: 11
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, monthSalaries.length === 0 ? /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: 9,
    style: {
      padding: "30px",
      textAlign: "center",
      color: "#94a3b8",
      fontSize: 12
    }
  }, "\uAE09\uC5EC \uAE30\uB85D \uC5C6\uC74C")) : monthSalaries.map(s => {
    const emp = employees.find(e => String(e.id) === String(s.empId));
    const gross = s.baseSalary + s.overtime + s.bonus;
    const deduct = gross - s.netPay;
    return /*#__PURE__*/React.createElement("tr", {
      key: s.id,
      style: {
        borderBottom: "1px solid #f1f5f9"
      }
    }, isAdmin && /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp?.name,
      photo: emp?.photo,
      size: 28
    }), emp?.name)), isAdmin && /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#64748b"
      }
    }, emp?.dept), !isAdmin && /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        fontWeight: 700
      }
    }, s.month), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, fmt(s.baseSalary)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#10b981"
      }
    }, s.overtime > 0 ? "+" + fmt(s.overtime) : "—"), isAdmin && /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        fontWeight: 700
      }
    }, fmt(gross)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#ef4444"
      }
    }, "-", fmt(deduct)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        fontWeight: 800,
        color: "#3b82f6"
      }
    }, fmt(s.netPay)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#94a3b8",
        fontSize: 11
      }
    }, s.paidAt), isAdmin && /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement(Btn, {
      onClick: () => setDetail(s),
      small: true
    }, "\uBA85\uC138\uC11C")));
  })))), detail && /*#__PURE__*/React.createElement(Modal, {
    title: "\uAE09\uC5EC \uBA85\uC138\uC11C",
    onClose: () => setDetail(null)
  }, (() => {
    const emp = employees.find(e => e.id === detail.empId);
    const gross = detail.baseSalary + detail.overtime + detail.bonus;
    const deduct = gross - detail.netPay;
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 20,
        padding: "12px 16px",
        background: "#f8fafc",
        borderRadius: 10
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp?.name,
      photo: emp?.photo,
      size: 42
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 800,
        fontSize: 16
      }
    }, emp?.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "#64748b"
      }
    }, detail.month, " \xB7 \uC9C0\uAE09\uC77C ", detail.paidAt))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 12,
        color: "#10b981",
        marginBottom: 8
      }
    }, "\uC9C0\uAE09 \uB0B4\uC5ED"), [["기본급", detail.baseSalary], ["초과수당", detail.overtime], ["상여금", detail.bonus]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "5px 0",
        borderBottom: "1px solid #f1f5f9",
        fontSize: 13
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#64748b"
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600
      }
    }, fmt(v), "\uC6D0"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 0",
        fontWeight: 800,
        fontSize: 14,
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("span", null, "\uD569\uACC4"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#10b981"
      }
    }, fmt(gross), "\uC6D0"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 700,
        fontSize: 12,
        color: "#ef4444",
        marginBottom: 8
      }
    }, "\uACF5\uC81C \uB0B4\uC5ED"), [["국민연금", detail.deductNational], ["건강보험", detail.deductHealth], ["고용보험", detail.deductEmployment], ["소득세", detail.deductIncomeTax]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "5px 0",
        borderBottom: "1px solid #f1f5f9",
        fontSize: 13
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#64748b"
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        color: "#ef4444"
      }
    }, "-", fmt(v), "\uC6D0"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 0",
        fontWeight: 800,
        fontSize: 14,
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("span", null, "\uD569\uACC4"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#ef4444"
      }
    }, "-", fmt(deduct), "\uC6D0")))), /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#0f172a",
        borderRadius: 10,
        padding: "16px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 16
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#94a3b8",
        fontWeight: 700
      }
    }, "\uC2E4\uC218\uB839\uC561"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#f59e0b",
        fontWeight: 900,
        fontSize: 22
      }
    }, fmt(detail.netPay), "\uC6D0")));
  })()), showAdd && /*#__PURE__*/React.createElement(Modal, {
    title: "\uAE09\uC5EC \uB4F1\uB85D",
    onClose: () => setShowAdd(false)
  }, /*#__PURE__*/React.createElement(SelectField, {
    label: "\uC9C1\uC6D0",
    value: form.empId,
    onChange: e => {
      const emp = employees.find(em => em.id === Number(e.target.value));
      const auto = autoCalc(emp?.baseSalary || 0);
      setForm(p => ({
        ...p,
        empId: e.target.value,
        baseSalary: emp?.baseSalary || 0,
        ...auto
      }));
    },
    options: [{
      value: "",
      label: "-- 선택 --"
    }, ...employees.map(e => ({
      value: String(e.id),
      label: `${e.name} (${e.dept})`
    }))]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(InputField, {
    label: "\uAE30\uBCF8\uAE09",
    value: form.baseSalary,
    onChange: e => setForm(p => ({
      ...p,
      ...autoCalc(e.target.value),
      baseSalary: e.target.value
    })),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uCD08\uACFC\uC218\uB2F9",
    value: form.overtime,
    onChange: e => setForm(p => ({
      ...p,
      overtime: e.target.value
    })),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0C1\uC5EC\uAE08",
    value: form.bonus,
    onChange: e => setForm(p => ({
      ...p,
      bonus: e.target.value
    })),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uAD6D\uBBFC\uC5F0\uAE08",
    value: form.deductNational,
    onChange: e => setForm(p => ({
      ...p,
      deductNational: e.target.value
    })),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uAC74\uAC15\uBCF4\uD5D8",
    value: form.deductHealth,
    onChange: e => setForm(p => ({
      ...p,
      deductHealth: e.target.value
    })),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uACE0\uC6A9\uBCF4\uD5D8",
    value: form.deductEmployment,
    onChange: e => setForm(p => ({
      ...p,
      deductEmployment: e.target.value
    })),
    type: "number"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC18C\uB4DD\uC138",
    value: form.deductIncomeTax,
    onChange: e => setForm(p => ({
      ...p,
      deductIncomeTax: e.target.value
    })),
    type: "number"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#f8fafc",
      borderRadius: 8,
      padding: "10px 14px",
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "#64748b"
    }
  }, "\uC608\uC0C1 \uC2E4\uC218\uB839\uC561"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      color: "#3b82f6",
      fontSize: 14
    }
  }, fmt(calcNet(form)), "\uC6D0")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: addSalary,
    style: {
      flex: 1
    }
  }, "\uB4F1\uB85D"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowAdd(false),
    variant: "secondary"
  }, "\uCDE8\uC18C"))));
}

/* ═══════════════════════ ACCOUNT MANAGEMENT ═══════════════════════ */
function AccountManagement({
  accounts,
  setAccounts,
  employees,
  currentUser,
  auth,
  db
}) {
  const isAdmin = currentUser.role === "admin";
  const [showChangePw, setShowChangePw] = useState(false);
  const [showResetTarget, setShowResetTarget] = useState(null); // account to reset
  const [pwForm, setPwForm] = useState({
    current: "",
    next: "",
    confirm: ""
  });
  const [pwErr, setPwErr] = useState("");
  const [pwOk, setPwOk] = useState("");

  // 비밀번호 변경 (Firebase Auth)
  async function changeMyPw() {
    setPwErr("");
    setPwOk("");
    if (pwForm.next.length < 6) {
      setPwErr("새 비밀번호는 6자리 이상이어야 합니다.");
      return;
    }
    if (pwForm.next !== pwForm.confirm) {
      setPwErr("새 비밀번호가 일치하지 않습니다.");
      return;
    }
    try {
      const user = auth.currentUser;
      // Re-authenticate first
      const cred = firebase.auth.EmailAuthProvider.credential(user.email, pwForm.current);
      await user.reauthenticateWithCredential(cred);
      await user.updatePassword(pwForm.next);
      setPwOk("비밀번호가 변경되었습니다!");
      setPwForm({
        current: "",
        next: "",
        confirm: ""
      });
    } catch (e) {
      if (e.code === "auth/wrong-password") setPwErr("현재 비밀번호가 올바르지 않습니다.");else setPwErr("변경 실패: " + e.message);
    }
  }

  // 관리자 비밀번호 초기화 (Firebase Auth - 이메일 발송)
  async function resetPw(acc) {
    try {
      await auth.sendPasswordResetEmail(acc.email || `${acc.loginId}@thechadol.hr`);
      setShowResetTarget(null);
      alert("[완료] " + acc.loginId + " 비밀번호 재설정 이메일을 발송했습니다.");
    } catch (e) {
      // fallback: just update pw field in Firestore
      await db.collection("userProfiles").doc(acc.uid).update({
        pw: "1234"
      });
      setShowResetTarget(null);
      alert("[완료] " + acc.loginId + " 비밀번호가 1234로 초기화되었습니다.");
    }
  }

  // 계정 활성/비활성
  function toggleActive(accUid) {
    // Firestore 업데이트
    db.collection("userProfiles").doc(accUid).update({
      active: !accounts.find(a => a.uid === accUid)?.active
    });
  }

  // 권한 변경
  function changeRole(accUid, role) {
    db.collection("userProfiles").doc(accUid).update({
      role
    });
  }
  const myAcc = accounts.find(a => Number(a.empId) === Number(currentUser.empId));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a",
      marginBottom: 20
    }
  }, "\uD83D\uDD11 \uACC4\uC815 \uAD00\uB9AC"), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 20,
      marginBottom: 20,
      border: "2px solid #fde68a"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 14,
      color: "#92400e",
      marginBottom: 14
    }
  }, "\uD83D\uDC64 \uB0B4 \uACC4\uC815 \uC815\uBCF4"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 12,
      marginBottom: 16
    }
  }, [{
    label: "아이디",
    value: myAcc?.id || "-"
  }, {
    label: "권한",
    value: myAcc?.role === "admin" ? "관리자" : "일반직원"
  }, {
    label: "마지막 로그인",
    value: myAcc?.lastLogin || "-"
  }].map(c => /*#__PURE__*/React.createElement("div", {
    key: c.label,
    style: {
      background: "#fef9f0",
      borderRadius: 8,
      padding: "10px 14px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: "#94a3b8",
      fontWeight: 700,
      textTransform: "uppercase",
      marginBottom: 4
    }
  }, c.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      color: "#0f172a"
    }
  }, c.value)))), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => {
      setShowChangePw(true);
      setPwErr("");
      setPwOk("");
    }
  }, "\uD83D\uDD12 \uBE44\uBC00\uBC88\uD638 \uBCC0\uACBD")), isAdmin && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 12,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    icon: "\uD83D\uDD11",
    label: "\uC804\uCCB4 \uACC4\uC815",
    value: accounts.length + "개",
    color: "#3b82f6"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: "\u2705",
    label: "\uD65C\uC131 \uACC4\uC815",
    value: accounts.filter(a => a.active).length + "개",
    color: "#10b981"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: "\uD83D\uDEAB",
    label: "\uBE44\uD65C\uC131 \uACC4\uC815",
    value: accounts.filter(a => !a.active).length + "개",
    color: "#ef4444"
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      background: "#f8fafc"
    }
  }, ["직원", "아이디", "권한", "생성일", "마지막로그인", "상태", "관리"].map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      padding: "11px 14px",
      textAlign: "left",
      fontWeight: 700,
      color: "#64748b",
      borderBottom: "1px solid #e2e8f0",
      fontSize: 11
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, accounts.map(acc => {
    const emp = employees.find(e => String(e.id) === String(acc.empId));
    return /*#__PURE__*/React.createElement("tr", {
      key: acc.uid || acc.loginId,
      style: {
        borderBottom: "1px solid #f1f5f9",
        opacity: acc.active ? 1 : 0.55
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp?.name,
      photo: emp?.photo,
      size: 28
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600
      }
    }, emp?.name || "(삭제된 직원)"))), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement("code", {
      style: {
        background: "#f1f5f9",
        padding: "2px 8px",
        borderRadius: 5,
        fontSize: 12,
        fontWeight: 700
      }
    }, acc.loginId || acc.uid?.slice(0, 8))), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, acc.loginId === "admin" ? /*#__PURE__*/React.createElement(Badge, {
      text: "\uAD00\uB9AC\uC790",
      bg: "#fef3c7",
      color: "#92400e"
    }) : /*#__PURE__*/React.createElement("select", {
      value: acc.role,
      onChange: e => changeRole(acc.id, e.target.value),
      style: {
        padding: "3px 8px",
        borderRadius: 6,
        border: "1.5px solid #e2e8f0",
        fontSize: 11,
        fontWeight: 700,
        background: "#fff",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement("option", {
      value: "employee"
    }, "\uC77C\uBC18\uC9C1\uC6D0"), /*#__PURE__*/React.createElement("option", {
      value: "admin"
    }, "\uAD00\uB9AC\uC790"))), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#94a3b8",
        fontSize: 12
      }
    }, acc.createdAt), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#94a3b8",
        fontSize: 12
      }
    }, acc.lastLogin), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        padding: "2px 8px",
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 700,
        background: acc.active ? "#d1fae5" : "#fee2e2",
        color: acc.active ? "#065f46" : "#991b1b"
      }
    }, acc.active ? "활성" : "비활성")), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6
      }
    }, acc.id !== "admin" && /*#__PURE__*/React.createElement("button", {
      onClick: () => toggleActive(acc.uid),
      style: {
        padding: "4px 10px",
        borderRadius: 6,
        border: "none",
        cursor: "pointer",
        fontWeight: 700,
        fontSize: 11,
        background: acc.active ? "#fee2e2" : "#d1fae5",
        color: acc.active ? "#dc2626" : "#065f46"
      }
    }, acc.active ? "비활성화" : "활성화"), /*#__PURE__*/React.createElement(Btn, {
      onClick: () => setShowResetTarget(acc),
      variant: "ghost",
      small: true
    }, "PW\uCD08\uAE30\uD654"))));
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      padding: "12px 14px",
      background: "#f8fafc",
      borderRadius: 8,
      fontSize: 12,
      color: "#64748b"
    }
  }, "\uD83D\uDCA1 \uC9C1\uC6D0 \uCD94\uAC00 \uC2DC \uACC4\uC815\uC774 \uC790\uB3D9 \uC0DD\uC131\uB429\uB2C8\uB2E4. \uCD08\uAE30 \uBE44\uBC00\uBC88\uD638\uB294 ", /*#__PURE__*/React.createElement("strong", null, "1234"), "\uC774\uBA70, \uC9C1\uC6D0\uC5D0\uAC8C \uBCC0\uACBD\uC744 \uC548\uB0B4\uD574 \uC8FC\uC138\uC694.")), showChangePw && /*#__PURE__*/React.createElement(Modal, {
    title: "\uD83D\uDD12 \uBE44\uBC00\uBC88\uD638 \uBCC0\uACBD",
    onClose: () => setShowChangePw(false)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16,
      padding: "10px 14px",
      background: "#f0fdf4",
      borderRadius: 8,
      fontSize: 12,
      color: "#065f46"
    }
  }, "\uD604\uC7AC \uB85C\uADF8\uC778: ", /*#__PURE__*/React.createElement("strong", null, myAcc?.id), " (", currentUser.name, ")"), /*#__PURE__*/React.createElement(InputField, {
    label: "\uD604\uC7AC \uBE44\uBC00\uBC88\uD638",
    value: pwForm.current,
    onChange: e => setPwForm(p => ({
      ...p,
      current: e.target.value
    })),
    type: "password",
    placeholder: "\uD604\uC7AC \uBE44\uBC00\uBC88\uD638 \uC785\uB825"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0C8 \uBE44\uBC00\uBC88\uD638",
    value: pwForm.next,
    onChange: e => setPwForm(p => ({
      ...p,
      next: e.target.value
    })),
    type: "password",
    placeholder: "\uC0C8 \uBE44\uBC00\uBC88\uD638 (4\uC790 \uC774\uC0C1)"
  }), /*#__PURE__*/React.createElement(InputField, {
    label: "\uC0C8 \uBE44\uBC00\uBC88\uD638 \uD655\uC778",
    value: pwForm.confirm,
    onChange: e => setPwForm(p => ({
      ...p,
      confirm: e.target.value
    })),
    type: "password",
    placeholder: "\uC0C8 \uBE44\uBC00\uBC88\uD638 \uC7AC\uC785\uB825"
  }), pwErr && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#ef4444",
      fontSize: 12,
      marginBottom: 10,
      padding: "8px 12px",
      background: "#fee2e2",
      borderRadius: 6
    }
  }, pwErr), pwOk && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#065f46",
      fontSize: 12,
      marginBottom: 10,
      padding: "8px 12px",
      background: "#d1fae5",
      borderRadius: 6
    }
  }, pwOk), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: changeMyPw,
    style: {
      flex: 1
    }
  }, "\uBCC0\uACBD\uD558\uAE30"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowChangePw(false),
    variant: "secondary"
  }, "\uB2EB\uAE30"))), showResetTarget && /*#__PURE__*/React.createElement(Modal, {
    title: "\uBE44\uBC00\uBC88\uD638 \uCD08\uAE30\uD654",
    onClose: () => setShowResetTarget(null)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "20px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 36,
      marginBottom: 12
    }
  }, "\uD83D\uDD04"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 16,
      color: "#0f172a",
      marginBottom: 8
    }
  }, employees.find(e => e.id === showResetTarget.empId)?.name, "(", showResetTarget.id, ")"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "#64748b",
      marginBottom: 20
    }
  }, "\uBE44\uBC00\uBC88\uD638\uB97C ", /*#__PURE__*/React.createElement("strong", null, "1234"), "\uB85C \uCD08\uAE30\uD654\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: () => resetPw(showResetTarget),
    variant: "danger"
  }, "\uCD08\uAE30\uD654"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowResetTarget(null),
    variant: "secondary"
  }, "\uCDE8\uC18C")))));
}

/* ═══════════════════════ LEAVE CALCULATOR ═══════════════════════ */
function LeaveCalculator({
  employees,
  leaves
}) {
  const baseDate = new Date().toISOString().slice(0, 10);
  const rows = employees.filter(e => e.status === "재직").map(emp => {
    const auto = calcAutoLeave(emp.joinDate, baseDate);
    const ys = getLeaveYearStats(emp, leaves, baseDate);
    const effective = ys.currentTotal;
    const used = ys.currentUsed;
    const remaining = ys.currentRemaining;
    const prevUnused = ys.prevUnused;
    return {
      emp,
      auto,
      effective,
      used,
      remaining,
      prevUnused
    };
  }).sort((a, b) => b.auto.totalMonths - a.auto.totalMonths);
  const TIERS = [{
    label: "1년 미만",
    min: 0,
    max: 12,
    color: "#94a3b8",
    days: "월 1일 (최대 11일)"
  }, {
    label: "1~2년",
    min: 12,
    max: 36,
    color: "#3b82f6",
    days: "15일"
  }, {
    label: "3~4년",
    min: 36,
    max: 60,
    color: "#10b981",
    days: "16일"
  }, {
    label: "5~6년",
    min: 60,
    max: 84,
    color: "#f59e0b",
    days: "17일"
  }, {
    label: "7년 이상",
    min: 84,
    max: 9999,
    color: "#8b5cf6",
    days: "18일+"
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a",
      marginBottom: 6
    }
  }, "\uD83D\uDCD0 \uC5F0\uCC28 \uC790\uB3D9\uACC4\uC0B0 \uD604\uD669"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "#64748b"
    }
  }, "\uADFC\uB85C\uAE30\uC900\uBC95 \uC81C60\uC870 \uAE30\uC900 \xB7 \uAE30\uC900\uC77C: ", baseDate)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(5,1fr)",
      gap: 10,
      marginBottom: 22
    }
  }, TIERS.map(t => {
    const cnt = employees.filter(e => {
      const m = calcAutoLeave(e.joinDate).totalMonths || 0;
      return e.status === "재직" && m >= t.min && m < t.max;
    }).length;
    return /*#__PURE__*/React.createElement(Card, {
      key: t.label,
      style: {
        padding: "12px 14px",
        borderTop: `3px solid ${t.color}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 18,
        fontWeight: 900,
        color: t.color
      }
    }, cnt, "\uBA85"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: "#0f172a",
        marginTop: 2
      }
    }, t.label), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: "#94a3b8",
        marginTop: 2
      }
    }, t.days));
  })), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    style: {
      background: "#f8fafc"
    }
  }, ["직원", "부서", "입사일", "근속", "연차(자동)", "연차(적용)", "사용", "잔여", "작년미사용", "계산방식"].map(h => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      padding: "11px 14px",
      textAlign: "left",
      fontWeight: 700,
      color: "#64748b",
      borderBottom: "1px solid #e2e8f0",
      fontSize: 11
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, rows.map(({
    emp,
    auto,
    effective,
    used,
    remaining,
    prevUnused
  }) => {
    const tier = TIERS.find(t => (auto.totalMonths || 0) >= t.min && (auto.totalMonths || 0) < t.max) || TIERS[0];
    return /*#__PURE__*/React.createElement("tr", {
      key: emp.id,
      style: {
        borderBottom: "1px solid #f1f5f9"
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: emp.name,
      photo: emp.photo,
      size: 28
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600
      }
    }, emp.name))), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#64748b"
      }
    }, emp.dept), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#64748b",
        fontSize: 12
      }
    }, emp.joinDate), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        padding: "2px 8px",
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 700,
        background: tier.color + "22",
        color: tier.color
      }
    }, auto.years, "\uB144 ", auto.months, "\uAC1C\uC6D4")), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        fontWeight: 800,
        color: "#16a34a",
        fontSize: 14
      }
    }, auto.total, "\uC77C"), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        fontWeight: 700
      }
    }, effective, "\uC77C"), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: "#f59e0b",
        fontWeight: 600
      }
    }, used, "\uC77C"), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        fontWeight: 800,
        color: remaining < 3 ? "#ef4444" : "#10b981"
      }
    }, remaining, "\uC77C"), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px",
        color: prevUnused > 0 ? "#92400e" : "#cbd5e1",
        fontWeight: prevUnused > 0 ? 700 : 400
      }
    }, prevUnused > 0 ? prevUnused + "\uC77C" : "-"), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: "11px 14px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        padding: "2px 8px",
        borderRadius: 99,
        fontSize: 10,
        fontWeight: 700,
        background: emp.autoLeave !== false ? "#dcfce7" : "#f1f5f9",
        color: emp.autoLeave !== false ? "#16a34a" : "#64748b"
      }
    }, emp.autoLeave !== false ? "🤖 자동" : "✏️ 수동")));
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      padding: "14px 16px",
      background: "#f8fafc",
      borderRadius: 10,
      border: "1px solid #e2e8f0",
      fontSize: 12,
      color: "#64748b",
      lineHeight: 1.8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: "#0f172a",
      marginBottom: 4
    }
  }, "\uD83D\uDCCB \uADFC\uB85C\uAE30\uC900\uBC95 \uC81C60\uC870 \uC5F0\uCC28 \uC0B0\uC815 \uAE30\uC900"), /*#__PURE__*/React.createElement("div", null, "\xB7 ", /*#__PURE__*/React.createElement("strong", null, "1\uB144 \uBBF8\uB9CC"), ": 1\uAC1C\uC6D4 \uAC1C\uADFC \uC2DC 1\uC77C \uBC1C\uC0DD, \uCD5C\uB300 11\uC77C"), /*#__PURE__*/React.createElement("div", null, "\xB7 ", /*#__PURE__*/React.createElement("strong", null, "1\uB144 \uC774\uC0C1"), ": 15\uC77C \uAE30\uBCF8 \uBD80\uC5EC"), /*#__PURE__*/React.createElement("div", null, "\xB7 ", /*#__PURE__*/React.createElement("strong", null, "3\uB144 \uC774\uC0C1"), ": 2\uB144\uB9C8\uB2E4 1\uC77C \uAC00\uC0B0 (3~4\uB144=16\uC77C, 5~6\uB144=17\uC77C ... \uCD5C\uB300 25\uC77C)"), /*#__PURE__*/React.createElement("div", null, "\xB7 \uC785\uC0AC\uC77C\uC744 \uAE30\uC900\uC73C\uB85C \uB9E4\uB144 \uC5F0\uCC28\uAC00 \uB9AC\uC14B\uB418\uba70, \uC804\ub144\ub3c4 \ubbf8\uc0ac\uc6a9 \uc5f0\ucc28\ub294 \'\uc791\ub144\ubbf8\uc0ac\uc6a9\' \uceec\ub7fc\uc5d0 \ucc38\uace0\uc6a9\uc73c\ub85c\ub9cc \ud45c\uc2dc\ub418\uace0 \uc62c\ud574 \uc5f0\ucc28\uc5d0\ub294 \ud569\uc0b0\ub418\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4."), /*#__PURE__*/React.createElement("div", null, "\xB7 \uC9C1\uC6D0 \uC0C1\uC138 > \uAE30\uBCF8\uC815\uBCF4 \uD0ED\uC5D0\uC11C \uC790\uB3D9\u2194\uC218\uB3D9 \uC804\uD658 \uAC00\uB2A5\uD569\uB2C8\uB2E4.")));
}

/* ═══════════════════════ NOTICES ═══════════════════════ */
function NoticeBoard({
  notices,
  setNotices,
  currentUser
}) {
  const isAdmin = currentUser.role === "admin";
  const [selected, setSelected] = useState(null);
  const [showWrite, setShowWrite] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState({
    title: "",
    content: "",
    important: false,
    images: []
  });
  const imgRef = useRef();
  const editImgRef = useRef();

  // 이미지 업로드 처리
  function handleImgUpload(e) {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const oversized = files.filter(f => f.size > 5 * 1024 * 1024);
    if (oversized.length) {
      alert("이미지는 5MB 이하만 업로드 가능합니다.");
      return;
    }
    if ((form.images || []).length + files.length > 5) {
      alert("이미지는 최대 5장까지 첨부할 수 있습니다.");
      return;
    }
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => setForm(p => ({
        ...p,
        images: [...(p.images || []), {
          id: Date.now() + Math.random(),
          name: file.name,
          data: ev.target.result,
          size: file.size
        }]
      }));
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }
  function removeImg(id) {
    setForm(p => ({
      ...p,
      images: (p.images || []).filter(img => img.id !== id)
    }));
  }
  function addNotice() {
    if (!form.title || !form.content) return alert("제목과 내용을 입력해주세요.");
    setNotices(prev => [{
      id: Date.now(),
      ...form,
      author: currentUser.name,
      authorId: currentUser.empId,
      createdAt: new Date().toISOString().slice(0, 10),
      views: 0
    }, ...prev]);
    setShowWrite(false);
    setForm({
      title: "",
      content: "",
      important: false,
      images: []
    });
  }
  function saveEdit() {
    if (!editTarget.title || !editTarget.content) return alert("제목과 내용을 입력해주세요.");
    setNotices(prev => prev.map(n => n.id === editTarget.id ? {
      ...editTarget
    } : n));
    setEditTarget(null);
  }
  function delNotice(id) {
    if (!confirm("삭제하시겠습니까?")) return;
    setNotices(prev => prev.filter(n => n.id !== id));
  }
  function openNotice(n) {
    setNotices(prev => prev.map(x => x.id === n.id ? {
      ...x,
      views: (x.views || 0) + 1
    } : x));
    setSelected({
      ...n,
      views: (n.views || 0) + 1
    });
  }

  // 이미지 미리보기 패널 컴포넌트
  function ImagePreview({
    images,
    onRemove
  }) {
    if (!images || images.length === 0) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        marginTop: 10
      }
    }, images.map(img => /*#__PURE__*/React.createElement("div", {
      key: img.id,
      style: {
        position: "relative",
        display: "inline-block"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: img.data,
      alt: img.name,
      style: {
        width: 80,
        height: 80,
        objectFit: "cover",
        borderRadius: 8,
        border: "1.5px solid #e2e8f0",
        cursor: "pointer"
      },
      onClick: () => window.open(img.data, "_blank")
    }), onRemove && /*#__PURE__*/React.createElement("button", {
      onClick: () => onRemove(img.id),
      style: {
        position: "absolute",
        top: -6,
        right: -6,
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: "#ef4444",
        border: "none",
        color: "#fff",
        fontSize: 11,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 800,
        lineHeight: 1,
        padding: 0
      }
    }, "\xD7"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        color: "#94a3b8",
        textAlign: "center",
        marginTop: 2,
        maxWidth: 80,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
      }
    }, img.name))));
  }

  // 공지 작성/수정 폼 내부 공통
  function NoticeForm({
    data,
    onChange,
    onImgUpload,
    onRemoveImg,
    imgRefEl
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(InputField, {
      label: "\uC81C\uBAA9",
      value: data.title,
      onChange: e => onChange({
        title: e.target.value
      }),
      placeholder: "\uACF5\uC9C0 \uC81C\uBAA9\uC744 \uC785\uB825\uD558\uC138\uC694"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        display: "block",
        fontSize: 11,
        fontWeight: 700,
        color: "#64748b",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        marginBottom: 5
      }
    }, "\uB0B4\uC6A9"), /*#__PURE__*/React.createElement("textarea", {
      value: data.content,
      onChange: e => onChange({
        content: e.target.value
      }),
      placeholder: "\uACF5\uC9C0 \uB0B4\uC6A9\uC744 \uC791\uC131\uD558\uC138\uC694...",
      style: {
        width: "100%",
        minHeight: 130,
        padding: "10px 12px",
        borderRadius: 8,
        border: "1.5px solid #e2e8f0",
        fontSize: 13,
        outline: "none",
        resize: "vertical",
        boxSizing: "border-box"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        display: "block",
        fontSize: 11,
        fontWeight: 700,
        color: "#64748b",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        marginBottom: 8
      }
    }, "\uC774\uBBF8\uC9C0 \uCCA8\uBD80 (", (data.images || []).length, "/5)"), /*#__PURE__*/React.createElement("div", {
      style: {
        border: "2px dashed #e2e8f0",
        borderRadius: 10,
        padding: "16px",
        background: "#f8fafc",
        cursor: "pointer",
        textAlign: "center"
      },
      onClick: () => imgRefEl.current.click()
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 24,
        marginBottom: 4
      }
    }, "\uD83D\uDDBC\uFE0F"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: "#64748b"
      }
    }, "\uD074\uB9AD\uD558\uC5EC \uC774\uBBF8\uC9C0 \uCD94\uAC00"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "#94a3b8",
        marginTop: 2
      }
    }, "JPG \xB7 PNG \xB7 GIF \xB7 WEBP \xB7 \uCD5C\uB300 5MB \xB7 \uCD5C\uB300 5\uC7A5")), /*#__PURE__*/React.createElement("input", {
      ref: imgRefEl,
      type: "file",
      accept: "image/*",
      multiple: true,
      onChange: onImgUpload,
      style: {
        display: "none"
      }
    }), /*#__PURE__*/React.createElement(ImagePreview, {
      images: data.images || [],
      onRemove: onRemoveImg
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      id: "imp2",
      checked: data.important || false,
      onChange: e => onChange({
        important: e.target.checked
      }),
      style: {
        width: 16,
        height: 16,
        cursor: "pointer"
      }
    }), /*#__PURE__*/React.createElement("label", {
      htmlFor: "imp2",
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: "#334155",
        cursor: "pointer"
      }
    }, "\uD83D\uDD34 \uD544\uB3C5 \uACF5\uC9C0\uB85C \uC124\uC815")));
  }
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a"
    }
  }, "\uD83D\uDCE2 \uACF5\uC9C0\uC0AC\uD56D"), isAdmin && /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setShowWrite(true)
  }, "\u270F\uFE0F \uACF5\uC9C0 \uC791\uC131")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "50px 1fr 70px 80px 50px",
      gap: 8,
      padding: "10px 16px",
      background: "#f8fafc",
      borderRadius: "10px 10px 0 0",
      border: "1px solid #e8ecf0",
      borderBottom: "none"
    }
  }, ["번호", "제목", "작성자", "날짜", "조회"].map(h => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: "#64748b"
    }
  }, h))), notices.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "40px",
      textAlign: "center",
      color: "#94a3b8",
      fontSize: 13,
      border: "1px solid #e8ecf0",
      borderRadius: "0 0 10px 10px"
    }
  }, "\uB4F1\uB85D\uB41C \uACF5\uC9C0\uC0AC\uD56D\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.") : notices.map((n, i) => /*#__PURE__*/React.createElement("div", {
    key: n.id,
    style: {
      display: "grid",
      gridTemplateColumns: "50px 1fr 70px 80px 50px",
      gap: 8,
      padding: "12px 16px",
      border: "1px solid #e8ecf0",
      borderTop: "none",
      background: n.important ? "#fffbeb" : "#fff",
      cursor: "pointer",
      transition: "background 0.1s"
    },
    onMouseEnter: e => e.currentTarget.style.background = n.important ? "#fef3c7" : "#f8fafc",
    onMouseLeave: e => e.currentTarget.style.background = n.important ? "#fffbeb" : "#fff"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94a3b8",
      paddingTop: 2
    }
  }, notices.length - i), /*#__PURE__*/React.createElement("div", {
    onClick: () => openNotice(n),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      minWidth: 0
    }
  }, n.important && /*#__PURE__*/React.createElement("span", {
    style: {
      background: "#ef4444",
      color: "#fff",
      fontSize: 9,
      fontWeight: 800,
      padding: "2px 5px",
      borderRadius: 4,
      flexShrink: 0
    }
  }, "\uD544\uB3C5"), (n.images || []).length > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "#3b82f6",
      flexShrink: 0
    }
  }, "\uD83D\uDDBC\uFE0F", (n.images || []).length), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: n.important ? 700 : 500,
      fontSize: 13,
      color: "#0f172a",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, n.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#64748b",
      paddingTop: 2
    }
  }, n.author), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94a3b8",
      paddingTop: 2
    }
  }, n.createdAt), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94a3b8",
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, n.views || 0, isAdmin && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      setEditTarget({
        ...n
      });
    },
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "#3b82f6",
      fontSize: 13,
      padding: "0 2px",
      lineHeight: 1
    }
  }, "\u270F\uFE0F"), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      delNotice(n.id);
    },
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "#ef4444",
      fontSize: 14,
      padding: "0 2px",
      lineHeight: 1
    }
  }, "\xD7")))))), selected && /*#__PURE__*/React.createElement(Modal, {
    title: "\uACF5\uC9C0\uC0AC\uD56D",
    onClose: () => setSelected(null),
    wide: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 6,
      flexWrap: "wrap"
    }
  }, selected.important && /*#__PURE__*/React.createElement("span", {
    style: {
      background: "#ef4444",
      color: "#fff",
      fontSize: 10,
      fontWeight: 800,
      padding: "2px 8px",
      borderRadius: 4
    }
  }, "\uD544\uB3C5"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontWeight: 800,
      fontSize: 18,
      color: "#0f172a",
      flex: 1
    }
  }, selected.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94a3b8"
    }
  }, "\uC791\uC131\uC790: ", selected.author, " \xB7 ", selected.createdAt, " \xB7 \uC870\uD68C ", selected.views, (selected.images || []).length > 0 && ` · 이미지 ${(selected.images || []).length}장`)), (selected.images || []).length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "#64748b",
      marginBottom: 8
    }
  }, "\uD83D\uDDBC\uFE0F \uCCA8\uBD80 \uC774\uBBF8\uC9C0 (", (selected.images || []).length, "\uC7A5)"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: (selected.images || []).length === 1 ? "1fr" : "repeat(auto-fill,minmax(200px,1fr))",
      gap: 8
    }
  }, (selected.images || []).map(img => /*#__PURE__*/React.createElement("div", {
    key: img.id,
    style: {
      borderRadius: 10,
      overflow: "hidden",
      border: "1px solid #e2e8f0",
      cursor: "pointer"
    },
    onClick: () => window.open(img.data, "_blank")
  }, /*#__PURE__*/React.createElement("img", {
    src: img.data,
    alt: img.name,
    style: {
      width: "100%",
      maxHeight: (selected.images || []).length === 1 ? "400px" : "160px",
      objectFit: "cover",
      display: "block"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "5px 8px",
      fontSize: 10,
      color: "#94a3b8",
      background: "#f8fafc",
      borderTop: "1px solid #f1f5f9",
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, img.name, " \xB7 ", (img.size / 1024).toFixed(0), "KB"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#f8fafc",
      borderRadius: 10,
      padding: "16px",
      minHeight: 80,
      fontSize: 14,
      color: "#334155",
      lineHeight: 1.8,
      whiteSpace: "pre-wrap"
    }
  }, selected.content)), showWrite && /*#__PURE__*/React.createElement(Modal, {
    title: "\u270F\uFE0F \uACF5\uC9C0\uC0AC\uD56D \uC791\uC131",
    onClose: () => {
      setShowWrite(false);
      setForm({
        title: "",
        content: "",
        important: false,
        images: []
      });
    },
    wide: true
  }, /*#__PURE__*/React.createElement(NoticeForm, {
    data: form,
    onChange: changes => setForm(p => ({
      ...p,
      ...changes
    })),
    onImgUpload: handleImgUpload,
    onRemoveImg: id => setForm(p => ({
      ...p,
      images: (p.images || []).filter(img => img.id !== id)
    })),
    imgRefEl: imgRef
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: addNotice,
    style: {
      flex: 1
    }
  }, "\uAC8C\uC2DC"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => {
      setShowWrite(false);
      setForm({
        title: "",
        content: "",
        important: false,
        images: []
      });
    },
    variant: "secondary"
  }, "\uCDE8\uC18C"))), editTarget && /*#__PURE__*/React.createElement(Modal, {
    title: "\u270F\uFE0F \uACF5\uC9C0\uC0AC\uD56D \uC218\uC815",
    onClose: () => setEditTarget(null),
    wide: true
  }, /*#__PURE__*/React.createElement(NoticeForm, {
    data: editTarget,
    onChange: changes => setEditTarget(p => ({
      ...p,
      ...changes
    })),
    onImgUpload: e => {
      const files = Array.from(e.target.files);
      if ((editTarget.images || []).length + files.length > 5) {
        alert("이미지는 최대 5장");
        return;
      }
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = ev => setEditTarget(p => ({
          ...p,
          images: [...(p.images || []), {
            id: Date.now() + Math.random(),
            name: file.name,
            data: ev.target.result,
            size: file.size
          }]
        }));
        reader.readAsDataURL(file);
      });
      e.target.value = "";
    },
    onRemoveImg: id => setEditTarget(p => ({
      ...p,
      images: (p.images || []).filter(img => img.id !== id)
    })),
    imgRefEl: editImgRef
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: saveEdit,
    style: {
      flex: 1
    }
  }, "\uC800\uC7A5"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setEditTarget(null),
    variant: "secondary"
  }, "\uCDE8\uC18C"))));
}

/* ═══════════════════════ EXCEL EXPORT + JSON BACKUP ═══════════════════════ */
function ExcelExport({
  employees,
  leaves,
  attendance,
  salary,
  accounts,
  notices,
  onRestore
}) {
  const [exporting, setExporting] = useState(false);
  const [lastExport, setLastExport] = useState(null);
  const [restorePreview, setRestorePreview] = useState(null);
  const [restoreErr, setRestoreErr] = useState("");
  const [tab, setTab] = useState("backup");
  const fileRef = useRef();
  function doJsonBackup() {
    try {
      const payload = {
        version: "1.0",
        exportedAt: new Date().toISOString(),
        exportedBy: "더차돌 HR 시스템",
        data: {
          employees,
          leaves,
          attendance,
          salary,
          accounts,
          notices
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json"
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `더차돌HR_백업_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setLastExport({
        type: "json",
        time: new Date().toLocaleTimeString("ko-KR"),
        filename: a.download
      });
    } catch (e) {
      alert("백업 실패: " + e.message);
    }
  }
  function handleRestoreFile(e) {
    setRestoreErr("");
    setRestorePreview(null);
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed.data || !parsed.data.employees) throw new Error("올바른 백업 파일이 아닙니다.");
        setRestorePreview(parsed);
      } catch (err) {
        setRestoreErr("❌ 파일 오류: " + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }
  function doRestore() {
    if (!restorePreview) return;
    if (!confirm("⚠️ 현재 모든 데이터가 백업 파일로 교체됩니다.\n계속하시겠습니까?")) return;
    onRestore(restorePreview.data);
    setRestorePreview(null);
    alert("[완료] 데이터 복구 완료! 앱이 백업 시점으로 복원되었습니다.");
  }
  function doExport(type) {
    setExporting(true);
    try {
      const wb = window.XLSX.utils.book_new();
      if (type === "all" || type === "employees") {
        const rows = employees.map(e => {
          const ys = getLeaveYearStats(e, leaves);
          return {
            "이름": e.name,
            "부서": e.dept,
            "직위": e.position,
            "직급": e.rank,
            "고용형태": e.employType,
            "성별": e.gender,
            "생년월일": e.birthDate,
            "연락처": e.phone,
            "이메일": e.email,
            "입사일": e.joinDate,
            "퇴사일": e.resignDate || "",
            "재직상태": e.status,
            "총연차": ys.currentTotal,
            "사용연차": ys.currentUsed,
            "잔여연차": ys.currentRemaining,
            "전년도미사용연차(참고)": ys.prevUnused,
            "기본급": e.baseSalary,
            "계좌": e.bankAccount,
            "긴급연락처": e.emergency?.phone || ""
          };
        });
        window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.json_to_sheet(rows), "직원명부");
      }
      if (type === "all" || type === "leaves") {
        const rows = leaves.map(l => {
          const emp = employees.find(e => String(e.id) === String(l.empId));
          return {
            "이름": emp?.name || "",
            "부서": emp?.dept || "",
            "휴가유형": l.type,
            "시작일": l.startDate,
            "종료일": l.endDate,
            "일수": l.days,
            "사유": l.reason,
            "상태": l.status,
            "신청일": l.appliedAt
          };
        });
        window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.json_to_sheet(rows), "연차내역");
      }
      if (type === "all" || type === "attendance") {
        const rows = attendance.map(a => {
          const emp = employees.find(e => String(e.id) === String(a.empId));
          const wm = a.clockIn && a.clockOut ? parseInt(a.clockOut.split(":")[0]) * 60 + parseInt(a.clockOut.split(":")[1]) - (parseInt(a.clockIn.split(":")[0]) * 60 + parseInt(a.clockIn.split(":")[1])) : null;
          return {
            "이름": emp?.name || "",
            "부서": emp?.dept || "",
            "날짜": a.date,
            "출근": a.clockIn,
            "퇴근": a.clockOut || "",
            "근무시간(분)": wm || "",
            "상태": a.status
          };
        });
        window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.json_to_sheet(rows), "근태내역");
      }
      if (type === "all" || type === "salary") {
        const rows = salary.map(s => {
          const emp = employees.find(e => String(e.id) === String(s.empId));
          const gross = s.baseSalary + s.overtime + s.bonus;
          return {
            "이름": emp?.name || "",
            "부서": emp?.dept || "",
            "급여월": s.month,
            "기본급": s.baseSalary,
            "초과수당": s.overtime,
            "상여금": s.bonus,
            "지급총액": gross,
            "국민연금": s.deductNational,
            "건강보험": s.deductHealth,
            "고용보험": s.deductEmployment,
            "소득세": s.deductIncomeTax,
            "실수령액": s.netPay,
            "지급일": s.paidAt
          };
        });
        window.XLSX.utils.book_append_sheet(wb, window.XLSX.utils.json_to_sheet(rows), "급여내역");
      }
      const filename = `더차돌HR_${type === "all" ? "전체" : type === "employees" ? "직원명부" : type === "leaves" ? "연차내역" : type === "attendance" ? "근태내역" : "급여내역"}_${new Date().toISOString().slice(0, 10)}.xlsx`;
      window.XLSX.writeFile(wb, filename);
      setLastExport({
        filename,
        time: new Date().toLocaleTimeString("ko-KR")
      });
    } catch (e) {
      alert("내보내기 실패: " + e.message);
    }
    setExporting(false);
  }
  const EXPORTS = [{
    key: "all",
    icon: "📦",
    label: "전체 데이터",
    desc: "직원명부·연차·근태·급여 모두",
    color: "#f59e0b"
  }, {
    key: "employees",
    icon: "👥",
    label: "직원 명부",
    desc: "직원 기본정보 및 이력",
    color: "#3b82f6"
  }, {
    key: "leaves",
    icon: "🗓️",
    label: "연차 내역",
    desc: "전체 연차 신청 및 승인 현황",
    color: "#10b981"
  }, {
    key: "attendance",
    icon: "📍",
    label: "근태 내역",
    desc: "출퇴근 기록 전체",
    color: "#8b5cf6"
  }, {
    key: "salary",
    icon: "💰",
    label: "급여 내역",
    desc: "월별 급여 및 공제 내역",
    color: "#ec4899"
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a",
      marginBottom: 6
    }
  }, "\uD83D\uDCBE \uB370\uC774\uD130 \uAD00\uB9AC"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "#64748b"
    }
  }, "\uBC31\uC5C5\xB7\uBCF5\uAD6C\xB7\uC5D1\uC140 \uB0B4\uBCF4\uB0B4\uAE30\uB97C \uD1B5\uD574 \uB370\uC774\uD130\uB97C \uC548\uC804\uD558\uAC8C \uAD00\uB9AC\uD558\uC138\uC694.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 22
    }
  }, [{
    key: "backup",
    label: "💾 JSON 백업 / 복구"
  }, {
    key: "excel",
    label: "📊 엑셀 내보내기"
  }].map(t => /*#__PURE__*/React.createElement("button", {
    key: t.key,
    onClick: () => setTab(t.key),
    style: {
      padding: "9px 20px",
      borderRadius: 9,
      border: "none",
      background: tab === t.key ? "#0f172a" : "#f1f5f9",
      color: tab === t.key ? "#f59e0b" : "#64748b",
      fontWeight: 700,
      fontSize: 13,
      cursor: "pointer"
    }
  }, t.label))), tab === "backup" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 20px",
      background: "linear-gradient(135deg,#1e3a5f,#0f172a)",
      borderRadius: 14,
      marginBottom: 22,
      display: "flex",
      gap: 14,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      flexShrink: 0
    }
  }, "\uD83D\uDEE1\uFE0F"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 15,
      color: "#f59e0b",
      marginBottom: 4
    }
  }, "\uB370\uC774\uD130 \uC644\uC804 \uBC31\uC5C5 \xB7 \uBCF5\uAD6C"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94a3b8",
      lineHeight: 1.7
    }
  }, "JSON \uBC31\uC5C5\uC740 \uC9C1\uC6D0 \uC0AC\uC9C4\xB7\uC11C\uB958\xB7\uACC4\uC815 \uC815\uBCF4\uB97C \uD3EC\uD568\uD55C ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "#fff"
    }
  }, "100% \uC644\uC804 \uBC31\uC5C5"), "\uC785\uB2C8\uB2E4.", /*#__PURE__*/React.createElement("br", null), "\uBE0C\uB77C\uC6B0\uC800 \uCE90\uC2DC \uC0AD\uC81C, \uAE30\uAE30 \uBCC0\uACBD, \uC571 \uCD08\uAE30\uD654 \uC2DC\uC5D0\uB3C4 \uC774 \uD30C\uC77C \uD558\uB098\uB85C \uC644\uC804 \uBCF5\uAD6C\uB429\uB2C8\uB2E4.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "#f59e0b"
    }
  }, "\uC815\uAE30\uC801(\uC8FC 1\uD68C \uC774\uC0C1)\uC73C\uB85C \uBC31\uC5C5\uC744 \uAD8C\uC7A5\uD569\uB2C8\uB2E4.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 18,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 24,
      border: "2px solid #bbf7d0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      background: "#dcfce7",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 24
    }
  }, "\uD83D\uDCE4"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 16,
      color: "#0f172a"
    }
  }, "\uBC31\uC5C5 \uB0B4\uBCF4\uB0B4\uAE30"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94a3b8",
      marginTop: 2
    }
  }, "\uD604\uC7AC \uB370\uC774\uD130 \uC804\uCCB4 \uC800\uC7A5"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, [{
    icon: "👥",
    label: "직원",
    count: `${employees.length}명`
  }, {
    icon: "🗓️",
    label: "연차신청",
    count: `${leaves.length}건`
  }, {
    icon: "📍",
    label: "근태기록",
    count: `${attendance.length}건`
  }, {
    icon: "💰",
    label: "급여기록",
    count: `${salary.length}건`
  }, {
    icon: "🔑",
    label: "계정",
    count: `${accounts.length}개`
  }, {
    icon: "📢",
    label: "공지사항",
    count: `${notices.length}건`
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    style: {
      display: "flex",
      justifyContent: "space-between",
      padding: "5px 0",
      borderBottom: "1px solid #f1f5f9",
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#64748b"
    }
  }, s.icon, " ", s.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: "#0f172a"
    }
  }, s.count)))), /*#__PURE__*/React.createElement(Btn, {
    onClick: doJsonBackup,
    style: {
      width: "100%",
      background: "#10b981",
      padding: "12px"
    }
  }, "\uD83D\uDCE5 \uBC31\uC5C5 \uD30C\uC77C \uB2E4\uC6B4\uB85C\uB4DC"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontSize: 11,
      color: "#94a3b8",
      textAlign: "center"
    }
  }, "\uD30C\uC77C\uBA85: \uB354\uCC28\uB3CCHR_\uBC31\uC5C5_", new Date().toISOString().slice(0, 10), ".json")), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 24,
      border: "2px solid #fde68a"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      background: "#fef3c7",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 24
    }
  }, "\uD83D\uDCE5"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 16,
      color: "#0f172a"
    }
  }, "\uBC31\uC5C5 \uBCF5\uAD6C"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94a3b8",
      marginTop: 2
    }
  }, "\uBC31\uC5C5 \uD30C\uC77C\uB85C \uB370\uC774\uD130 \uBCF5\uC6D0"))), !restorePreview ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      border: "2px dashed #fde68a",
      borderRadius: 10,
      padding: "28px 20px",
      textAlign: "center",
      marginBottom: 14,
      cursor: "pointer",
      background: "#fefdf8"
    },
    onClick: () => fileRef.current.click()
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      marginBottom: 8
    }
  }, "\uD83D\uDCC2"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "#92400e"
    }
  }, "\uBC31\uC5C5 \uD30C\uC77C \uC120\uD0DD"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "#94a3b8",
      marginTop: 4
    }
  }, ".json \uD30C\uC77C\uB9CC \uC9C0\uC6D0")), /*#__PURE__*/React.createElement("input", {
    ref: fileRef,
    type: "file",
    accept: ".json",
    onChange: handleRestoreFile,
    style: {
      display: "none"
    }
  }), restoreErr && /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#ef4444",
      fontSize: 12,
      padding: "8px 12px",
      background: "#fee2e2",
      borderRadius: 6
    }
  }, restoreErr)) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#f0fdf4",
      borderRadius: 10,
      padding: "12px 14px",
      marginBottom: 14,
      border: "1px solid #bbf7d0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 12,
      color: "#065f46",
      marginBottom: 8
    }
  }, "\u2705 \uBC31\uC5C5 \uD30C\uC77C \uD655\uC778\uB428"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#334155",
      lineHeight: 1.8
    }
  }, /*#__PURE__*/React.createElement("div", null, "\uD83D\uDCC5 \uBC31\uC5C5\uC77C\uC2DC: ", /*#__PURE__*/React.createElement("strong", null, restorePreview.exportedAt?.slice(0, 16).replace("T", " "))), /*#__PURE__*/React.createElement("div", null, "\uD83D\uDC65 \uC9C1\uC6D0: ", /*#__PURE__*/React.createElement("strong", null, restorePreview.data.employees?.length, "\uBA85")), /*#__PURE__*/React.createElement("div", null, "\uD83D\uDDD3\uFE0F \uC5F0\uCC28: ", /*#__PURE__*/React.createElement("strong", null, restorePreview.data.leaves?.length, "\uAC74")), /*#__PURE__*/React.createElement("div", null, "\uD83D\uDCB0 \uAE09\uC5EC: ", /*#__PURE__*/React.createElement("strong", null, restorePreview.data.salary?.length, "\uAC74")))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff7ed",
      borderRadius: 8,
      padding: "10px 12px",
      marginBottom: 14,
      fontSize: 11,
      color: "#c2410c",
      border: "1px solid #fed7aa"
    }
  }, "\uC8FC\uC758: \uBCF5\uAD6C \uC2DC \uD604\uC7AC \uB370\uC774\uD130\uAC00 \uBAA8\uB450 \uAD50\uCCB4\uB429\uB2C8\uB2E4."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: doRestore,
    style: {
      flex: 1,
      background: "#f59e0b",
      padding: "10px"
    }
  }, "\uD83D\uDD04 \uBCF5\uAD6C \uC2E4\uD589"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => {
      setRestorePreview(null);
      setRestoreErr("");
    },
    variant: "secondary"
  }, "\uCDE8\uC18C"))))), lastExport?.type === "json" && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 18px",
      background: "#f0fdf4",
      borderRadius: 10,
      border: "1px solid #bbf7d0",
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18
    }
  }, "\u2705"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "#065f46"
    }
  }, "\uBC31\uC5C5 \uC644\uB8CC"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#16a34a"
    }
  }, lastExport.filename, " \xB7 ", lastExport.time))), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 18,
      background: "#f8fafc"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "#0f172a",
      marginBottom: 12
    }
  }, "\uD83D\uDCCB \uBC31\uC5C5 & \uBCF5\uAD6C \uAC00\uC774\uB4DC"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, [{
    title: "언제 백업하나요?",
    items: ["직원 추가/수정 후", "급여 등록 후", "월말·주말 정기 백업", "기기 교체 전"]
  }, {
    title: "복구 방법",
    items: ["데이터 관리 > JSON 백업/복구 탭", "'백업 파일 선택' 클릭", "저장된 .json 파일 선택", "복구 실행 → 완료"]
  }].map(g => /*#__PURE__*/React.createElement("div", {
    key: g.title
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 12,
      color: "#64748b",
      marginBottom: 6
    }
  }, g.title), g.items.map((item, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      marginBottom: 4,
      fontSize: 12,
      color: "#334155"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#f59e0b",
      fontWeight: 700,
      minWidth: 14
    }
  }, i + 1, "."), item))))))), tab === "excel" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
      gap: 14,
      marginBottom: 24
    }
  }, EXPORTS.map(ex => /*#__PURE__*/React.createElement(Card, {
    key: ex.key,
    style: {
      padding: 20,
      cursor: "pointer",
      transition: "all 0.15s"
    },
    onMouseEnter: e => {
      e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.12)";
      e.currentTarget.style.transform = "translateY(-2px)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = "";
      e.currentTarget.style.transform = "";
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: ex.color + "22",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 22
    }
  }, ex.icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 15,
      color: "#0f172a"
    }
  }, ex.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#94a3b8",
      marginTop: 2
    }
  }, ex.desc))), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => doExport(ex.key),
    disabled: exporting,
    style: {
      width: "100%",
      background: ex.color
    }
  }, exporting ? "처리 중..." : "⬇ 다운로드")))), lastExport?.type === "xlsx" && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 18px",
      background: "#f0fdf4",
      borderRadius: 10,
      border: "1px solid #bbf7d0",
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18
    }
  }, "\u2705"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "#065f46"
    }
  }, "\uB0B4\uBCF4\uB0B4\uAE30 \uC644\uB8CC"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "#16a34a"
    }
  }, lastExport.filename, " \xB7 ", lastExport.time))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      padding: "14px 16px",
      background: "#fff7ed",
      borderRadius: 10,
      border: "1px solid #fed7aa",
      fontSize: 12,
      color: "#c2410c"
    }
  }, "\u26A0\uFE0F \uC5D1\uC140 \uD30C\uC77C\uC740 \uC870\uD68C\xB7\uBD84\uC11D\uC6A9\uC785\uB2C8\uB2E4. ", /*#__PURE__*/React.createElement("strong", null, "\uC644\uC804 \uBCF5\uAD6C\uB294 JSON \uBC31\uC5C5\uC744 \uC0AC\uC6A9"), "\uD558\uC138\uC694.")));
}

/* ═══════════════════════ ORG SETTINGS ═══════════════════════ */
const COLOR_PALETTE = ["#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4", "#f97316", "#84cc16", "#ef4444", "#64748b", "#0f172a", "#be185d"];
function OrgSettings({
  settings,
  setSettings
}) {
  const [tab, setTab] = useState("depts");
  const [editing, setEditing] = useState(null); // { type, item }
  const [adding, setAdding] = useState(null); // type string

  const TABS = [{
    key: "depts",
    label: "🏢 부서",
    hasColor: true
  }, {
    key: "ranks",
    label: "🎖️ 직급",
    hasColor: false
  }, {
    key: "employTypes",
    label: "📋 고용형태",
    hasColor: true
  }];
  function getList(type) {
    return [...(settings[type] || [])].sort((a, b) => a.order - b.order);
  }
  function addItem(type, name, color) {
    if (!name.trim()) {
      alert("이름을 입력해주세요.");
      return;
    }
    const list = settings[type] || [];
    if (list.find(i => i.name === name.trim())) {
      alert("이미 존재하는 이름입니다.");
      return;
    }
    const newItem = {
      id: Date.now(),
      name: name.trim(),
      order: list.length + 1,
      ...(color ? {
        color
      } : {})
    };
    setSettings(p => ({
      ...p,
      [type]: [...list, newItem]
    }));
    setAdding(null);
  }
  function updateItem(type, id, changes) {
    setSettings(p => ({
      ...p,
      [type]: p[type].map(i => i.id === id ? {
        ...i,
        ...changes
      } : i)
    }));
    setEditing(null);
  }
  function deleteItem(type, id) {
    const list = settings[type] || [];
    const item = list.find(i => i.id === id);
    if (!item) return;
    if (!confirm("\"" + item.name + "\"을(를) 삭제하시겠습니까? 이미 사용 중인 직원이 있어도 삭제됩니다.")) return;
    setSettings(p => ({
      ...p,
      [type]: p[type].filter(i => i.id !== id).map((i, idx) => ({
        ...i,
        order: idx + 1
      }))
    }));
  }
  function moveItem(type, id, dir) {
    const list = [...(settings[type] || [])].sort((a, b) => a.order - b.order);
    const idx = list.findIndex(i => i.id === id);
    const swapIdx = dir === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= list.length) return;
    [list[idx].order, list[swapIdx].order] = [list[swapIdx].order, list[idx].order];
    setSettings(p => ({
      ...p,
      [type]: list
    }));
  }
  const hasColor = TABS.find(t => t.key === tab)?.hasColor;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 18,
      color: "#0f172a",
      marginBottom: 20
    }
  }, "\u2699\uFE0F \uC870\uC9C1 \uC124\uC815"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginBottom: 22
    }
  }, TABS.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.key,
    onClick: () => {
      setTab(t.key);
      setEditing(null);
      setAdding(null);
    },
    style: {
      padding: "9px 20px",
      borderRadius: 9,
      border: "none",
      fontWeight: 700,
      fontSize: 13,
      cursor: "pointer",
      background: tab === t.key ? "#0f172a" : "#f1f5f9",
      color: tab === t.key ? "#f59e0b" : "#64748b"
    }
  }, t.label, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      opacity: 0.7
    }
  }, "(", getList(tab === t.key ? tab : t.key).length, ")")))), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 20px",
      background: "#f8fafc",
      borderBottom: "1px solid #e2e8f0",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 13,
      color: "#0f172a"
    }
  }, TABS.find(t => t.key === tab)?.label, " \uBAA9\uB85D"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setAdding(tab),
    small: true
  }, "+ \uCD94\uAC00")), /*#__PURE__*/React.createElement("div", null, getList(tab).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "30px",
      textAlign: "center",
      color: "#94a3b8",
      fontSize: 13
    }
  }, "\uB4F1\uB85D\uB41C \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uCD94\uAC00 \uBC84\uD2BC\uC744 \uB20C\uB7EC \uC2DC\uC791\uD558\uC138\uC694."), getList(tab).map((item, idx, arr) => /*#__PURE__*/React.createElement("div", {
    key: item.id,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 20px",
      borderBottom: idx < arr.length - 1 ? "1px solid #f1f5f9" : "none",
      background: editing?.item?.id === item.id ? "#fefdf8" : "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => moveItem(tab, item.id, "up"),
    disabled: idx === 0,
    style: {
      background: "none",
      border: "none",
      cursor: idx === 0 ? "not-allowed" : "pointer",
      color: idx === 0 ? "#e2e8f0" : "#94a3b8",
      fontSize: 12,
      padding: "1px 4px",
      lineHeight: 1
    }
  }, "\u25B2"), /*#__PURE__*/React.createElement("button", {
    onClick: () => moveItem(tab, item.id, "down"),
    disabled: idx === arr.length - 1,
    style: {
      background: "none",
      border: "none",
      cursor: idx === arr.length - 1 ? "not-allowed" : "pointer",
      color: idx === arr.length - 1 ? "#e2e8f0" : "#94a3b8",
      fontSize: 12,
      padding: "1px 4px",
      lineHeight: 1
    }
  }, "\u25BC")), hasColor && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 14,
      height: 14,
      borderRadius: "50%",
      background: item.color || "#cbd5e1",
      flexShrink: 0
    }
  }), editing?.item?.id === item.id && editing?.type === tab ? /*#__PURE__*/React.createElement(EditRow, {
    item: editing.item,
    hasColor: hasColor,
    onChange: changes => setEditing(p => ({
      ...p,
      item: {
        ...p.item,
        ...changes
      }
    })),
    onSave: () => updateItem(tab, item.id, editing.item),
    onCancel: () => setEditing(null)
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      color: "#0f172a"
    }
  }, item.name), hasColor && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: "1px 8px",
      borderRadius: 99,
      fontSize: 11,
      fontWeight: 600,
      background: (item.color || "#cbd5e1") + "22",
      color: item.color || "#64748b"
    }
  }, item.name)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "#94a3b8",
      marginTop: 2
    }
  }, "\uC21C\uC11C ", item.order)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: () => setEditing({
      type: tab,
      item: {
        ...item
      }
    }),
    variant: "blue",
    small: true
  }, "\uC218\uC815"), /*#__PURE__*/React.createElement(Btn, {
    onClick: () => deleteItem(tab, item.id),
    variant: "danger",
    small: true
  }, "\uC0AD\uC81C")))))), adding === tab && /*#__PURE__*/React.createElement(AddRow, {
    hasColor: hasColor,
    onAdd: (name, color) => addItem(tab, name, color),
    onCancel: () => setAdding(null)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      padding: "12px 16px",
      background: "#fef9f0",
      borderRadius: 10,
      border: "1px solid #fde68a",
      fontSize: 12,
      color: "#92400e",
      lineHeight: 1.8
    }
  }, "\uD83D\uDCA1 ", /*#__PURE__*/React.createElement("strong", null, "\uBD80\uC11C \uC0C9\uC0C1"), "\uC740 \uC9C1\uC6D0 \uCE74\uB4DC\uC640 \uB300\uC2DC\uBCF4\uB4DC \uCC28\uD2B8\uC5D0 \uBC18\uC601\uB429\uB2C8\uB2E4.", /*#__PURE__*/React.createElement("br", null), "\uD83D\uDCA1 \uC0AD\uC81C\uD55C \uD56D\uBAA9\uC740 \uAE30\uC874 \uC9C1\uC6D0 \uB370\uC774\uD130\uC5D0\uB294 \uC720\uC9C0\uB418\uC9C0\uB9CC \uC0C8 \uC9C1\uC6D0 \uCD94\uAC00 \uC2DC \uC120\uD0DD \uBD88\uAC00\uD569\uB2C8\uB2E4.", /*#__PURE__*/React.createElement("br", null), "\uD83D\uDCA1 \u25B2\u25BC \uBC84\uD2BC\uC73C\uB85C \uB4DC\uB86D\uB2E4\uC6B4 \uBAA9\uB85D\uC758 \uC21C\uC11C\uB97C \uBC14\uAFC0 \uC218 \uC788\uC2B5\uB2C8\uB2E4."));
}
function EditRow({
  item,
  hasColor,
  onChange,
  onSave,
  onCancel
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      flex: 1,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: item.name,
    onChange: e => onChange({
      name: e.target.value
    }),
    style: {
      flex: 1,
      minWidth: 120,
      padding: "7px 10px",
      borderRadius: 7,
      border: "1.5px solid #f59e0b",
      fontSize: 13,
      outline: "none",
      fontWeight: 600
    },
    autoFocus: true,
    onKeyDown: e => {
      if (e.key === "Enter") onSave();
      if (e.key === "Escape") onCancel();
    }
  }), hasColor && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      flexWrap: "wrap"
    }
  }, COLOR_PALETTE.map(c => /*#__PURE__*/React.createElement("div", {
    key: c,
    onClick: () => onChange({
      color: c
    }),
    style: {
      width: 20,
      height: 20,
      borderRadius: "50%",
      background: c,
      cursor: "pointer",
      flexShrink: 0,
      border: item.color === c ? "3px solid #0f172a" : "2px solid transparent",
      transform: item.color === c ? "scale(1.2)" : "scale(1)",
      transition: "all 0.1s"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: onSave,
    small: true
  }, "\uC800\uC7A5"), /*#__PURE__*/React.createElement(Btn, {
    onClick: onCancel,
    variant: "secondary",
    small: true
  }, "\uCDE8\uC18C")));
}
function AddRow({
  hasColor,
  onAdd,
  onCancel
}) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("#3b82f6");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 20px",
      borderTop: "2px dashed #e2e8f0",
      background: "#fefdf8"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 12,
      color: "#64748b",
      marginBottom: 10
    }
  }, "\uC0C8 \uD56D\uBAA9 \uCD94\uAC00"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: name,
    onChange: e => setName(e.target.value),
    placeholder: "\uC774\uB984 \uC785\uB825",
    style: {
      flex: 1,
      minWidth: 140,
      padding: "8px 12px",
      borderRadius: 8,
      border: "1.5px solid #e2e8f0",
      fontSize: 13,
      outline: "none"
    },
    autoFocus: true,
    onKeyDown: e => {
      if (e.key === "Enter") onAdd(name, color);
      if (e.key === "Escape") onCancel();
    }
  }), hasColor && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 4,
      flexWrap: "wrap"
    }
  }, COLOR_PALETTE.map(c => /*#__PURE__*/React.createElement("div", {
    key: c,
    onClick: () => setColor(c),
    style: {
      width: 22,
      height: 22,
      borderRadius: "50%",
      background: c,
      cursor: "pointer",
      border: color === c ? "3px solid #0f172a" : "2px solid transparent",
      transform: color === c ? "scale(1.2)" : "scale(1)",
      transition: "all 0.1s"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Btn, {
    onClick: () => onAdd(name, color),
    small: true
  }, "\uCD94\uAC00"), /*#__PURE__*/React.createElement(Btn, {
    onClick: onCancel,
    variant: "secondary",
    small: true
  }, "\uCDE8\uC18C"))));
}

/* ═══════════════════════ MAIN APP ═══════════════════════ */
function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [salary, setSalary] = useState([]);
  const [notices, setNotices] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [settings, setSettings] = useState(INIT_SETTINGS);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [syncStatus, setSyncStatus] = useState("idle"); // idle | saving | saved | error

  // ── Firebase Auth 상태 감지 ──────────────────────────────────────────
  useEffect(() => {
    const unsub = firebase.auth().onAuthStateChanged(async user => {
      if (user) {
        try {
          const profileDoc = await firebase.firestore().collection("userProfiles").doc(user.uid).get();
          if (profileDoc.exists) {
            const profile = profileDoc.data();
            if (!profile.active) {
              firebase.auth().signOut();
              setCurrentUser(null);
              setAuthLoading(false);
              return;
            }
            const empDoc = await firebase.firestore().collection("employees").doc(String(profile.empId)).get();
            setCurrentUser({
              uid: user.uid,
              email: user.email,
              name: empDoc.exists ? empDoc.data().name : "관리자",
              empId: profile.empId,
              role: profile.role,
              loginId: profile.loginId
            });
            // 마지막 로그인 업데이트
            firebase.firestore().collection("userProfiles").doc(user.uid).update({
              lastLogin: new Date().toISOString().slice(0, 10)
            }).catch(() => {});
          } else {
            await firebase.auth().signOut();
            setCurrentUser(null);
          }
        } catch (e) {
          console.error("Profile load error:", e);
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  // ── Firestore 실시간 리스너 (로그인 후) ──────────────────────────────
  useEffect(() => {
    if (!currentUser) return;
    const db = firebase.firestore();
    const unsubs = [];
    unsubs.push(db.collection("employees").onSnapshot(snap => {
      setEmployees(snap.docs.map(d => ({
        ...d.data(),
        id: isNaN(d.id) ? d.id : Number(d.id)
      })));
    }));
    unsubs.push(db.collection("leaves").orderBy("appliedAt", "desc").onSnapshot(snap => {
      setLeaves(snap.docs.map(d => ({
        ...d.data(),
        id: d.id,
        empId: d.data().empId
      })));
    }));
    unsubs.push(db.collection("attendance").orderBy("date", "desc").onSnapshot(snap => {
      setAttendance(snap.docs.map(d => ({
        ...d.data(),
        id: d.id
      })));
    }));
    unsubs.push(db.collection("salary").onSnapshot(snap => {
      setSalary(snap.docs.map(d => ({
        ...d.data(),
        id: d.id
      })));
    }));
    unsubs.push(db.collection("notices").orderBy("createdAt", "desc").onSnapshot(snap => {
      setNotices(snap.docs.map(d => ({
        ...d.data(),
        id: d.id
      })));
    }));
    unsubs.push(db.collection("userProfiles").onSnapshot(snap => {
      setAccounts(snap.docs.map(d => ({
        ...d.data(),
        uid: d.id
      })));
    }));
    unsubs.push(db.collection("settings").doc("org").onSnapshot(snap => {
      if (snap.exists) setSettings(snap.data());
    }));
    return () => unsubs.forEach(u => u());
  }, [currentUser]);

  // ── Firestore CRUD 헬퍼 ──────────────────────────────────────────────
  const db = firebase.firestore();
  async function fsAdd(col, data) {
    setSyncStatus("saving");
    try {
      const ref = await db.collection(col).add({
        ...data,
        _updatedAt: new Date().toISOString()
      });
      setSyncStatus("saved");
      setTimeout(() => setSyncStatus("idle"), 1500);
      return ref.id;
    } catch (e) {
      setSyncStatus("error");
      alert("저장 실패: " + e.message);
      throw e;
    }
  }
  async function fsSet(col, id, data) {
    setSyncStatus("saving");
    try {
      await db.collection(col).doc(String(id)).set({
        ...data,
        _updatedAt: new Date().toISOString()
      });
      setSyncStatus("saved");
      setTimeout(() => setSyncStatus("idle"), 1500);
    } catch (e) {
      setSyncStatus("error");
      alert("저장 실패: " + e.message);
      throw e;
    }
  }
  async function fsUpdate(col, id, data) {
    setSyncStatus("saving");
    try {
      await db.collection(col).doc(String(id)).update({
        ...data,
        _updatedAt: new Date().toISOString()
      });
      setSyncStatus("saved");
      setTimeout(() => setSyncStatus("idle"), 1500);
    } catch (e) {
      setSyncStatus("error");
      alert("수정 실패: " + e.message);
      throw e;
    }
  }
  async function fsDelete(col, id) {
    setSyncStatus("saving");
    try {
      await db.collection(col).doc(String(id)).delete();
      setSyncStatus("saved");
      setTimeout(() => setSyncStatus("idle"), 1500);
    } catch (e) {
      setSyncStatus("error");
      alert("삭제 실패: " + e.message);
      throw e;
    }
  }

  // ── 상태 업데이트를 Firestore로 라우팅 ────────────────────────────────
  async function setEmployeesFs(updaterOrArray) {
    const newList = typeof updaterOrArray === "function" ? updaterOrArray(employees) : updaterOrArray;
    const oldIds = new Set(employees.map(e => String(e.id)));
    const newIds = new Set(newList.map(e => String(e.id)));
    // 삭제된 항목
    for (const id of oldIds) if (!newIds.has(id)) await fsDelete("employees", id);
    // 추가/수정된 항목
    for (const emp of newList) {
      const {
        id,
        ...rest
      } = emp;
      if (!oldIds.has(String(id))) {
        await fsSet("employees", id, rest);
      } else {
        const old = employees.find(e => String(e.id) === String(id));
        if (JSON.stringify(old) !== JSON.stringify(emp)) await fsSet("employees", id, rest);
      }
    }
  }
  async function setLeavesFs(updaterOrArray) {
    const newList = typeof updaterOrArray === "function" ? updaterOrArray(leaves) : updaterOrArray;
    const oldIds = new Set(leaves.map(l => String(l.id)));
    const newIds = new Set(newList.map(l => String(l.id)));
    for (const id of oldIds) if (!newIds.has(id)) await fsDelete("leaves", id);
    for (const item of newList) {
      const {
        id,
        ...rest
      } = item;
      if (!oldIds.has(String(id))) await fsSet("leaves", id, rest);else {
        const old = leaves.find(l => String(l.id) === String(id));
        if (JSON.stringify(old) !== JSON.stringify(item)) await fsSet("leaves", id, rest);
      }
    }
  }
  async function setAttendanceFs(updaterOrArray) {
    const newList = typeof updaterOrArray === "function" ? updaterOrArray(attendance) : updaterOrArray;
    const oldIds = new Set(attendance.map(a => String(a.id)));
    const newIds = new Set(newList.map(a => String(a.id)));
    for (const id of oldIds) if (!newIds.has(id)) await fsDelete("attendance", id);
    for (const item of newList) {
      const {
        id,
        ...rest
      } = item;
      if (!oldIds.has(String(id))) await fsSet("attendance", id, rest);else {
        const old = attendance.find(a => String(a.id) === String(id));
        if (JSON.stringify(old) !== JSON.stringify(item)) await fsSet("attendance", id, rest);
      }
    }
  }
  async function setSalaryFs(updaterOrArray) {
    const newList = typeof updaterOrArray === "function" ? updaterOrArray(salary) : updaterOrArray;
    const oldIds = new Set(salary.map(s => String(s.id)));
    const newIds = new Set(newList.map(s => String(s.id)));
    for (const id of oldIds) if (!newIds.has(id)) await fsDelete("salary", id);
    for (const item of newList) {
      const {
        id,
        ...rest
      } = item;
      if (!oldIds.has(String(id))) await fsSet("salary", id, rest);else {
        const old = salary.find(s => String(s.id) === String(id));
        if (JSON.stringify(old) !== JSON.stringify(item)) await fsSet("salary", id, rest);
      }
    }
  }
  async function setNoticesFs(updaterOrArray) {
    const newList = typeof updaterOrArray === "function" ? updaterOrArray(notices) : updaterOrArray;
    const oldIds = new Set(notices.map(n => String(n.id)));
    const newIds = new Set(newList.map(n => String(n.id)));
    for (const id of oldIds) if (!newIds.has(id)) await fsDelete("notices", id);
    for (const item of newList) {
      const {
        id,
        ...rest
      } = item;
      if (!oldIds.has(String(id))) await fsSet("notices", id, rest);else {
        const old = notices.find(n => String(n.id) === String(id));
        if (JSON.stringify(old) !== JSON.stringify(item)) await fsSet("notices", id, rest);
      }
    }
  }
  async function setAccountsFs(updaterOrArray) {
    const newList = typeof updaterOrArray === "function" ? updaterOrArray(accounts) : updaterOrArray;
    for (const acc of newList) {
      const {
        uid,
        ...rest
      } = acc;
      if (uid) await db.collection("userProfiles").doc(uid).set(rest, {
        merge: true
      });
    }
  }
  async function setSettingsFs(updaterOrArray) {
    const newData = typeof updaterOrArray === "function" ? updaterOrArray(settings) : updaterOrArray;
    await fsSet("settings", "org", newData);
  }

  // 로딩 중
  if (authLoading) return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      background: "#0f172a",
      flexDirection: "column",
      gap: 16,
      fontFamily: "'Noto Sans KR',sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      background: "#f59e0b",
      borderRadius: 12,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 22
    }
  }, "\uD83C\uDFE2"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff",
      fontWeight: 700,
      fontSize: 15
    }
  }, "\uB354\uCC28\uB3CC HR"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#475569",
      fontSize: 12
    }
  }, "\uC5F0\uACB0 \uC911..."), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      border: "3px solid #f59e0b",
      borderTop: "3px solid transparent",
      borderRadius: "50%",
      animation: "spin 0.8s linear infinite"
    }
  }), /*#__PURE__*/React.createElement("style", null, "@keyframes spin{to{transform:rotate(360deg)}}"));
  if (!currentUser) return /*#__PURE__*/React.createElement(FirebaseLoginScreen, {
    employees: employees,
    db: firebase.firestore(),
    auth: firebase.auth(),
    onLogin: setCurrentUser
  });
  const isAdmin = currentUser.role === "admin";
  const pendingLeaves = leaves.filter(l => l.status === "대기").length;
  const unreadNotices = notices.filter(n => n.important).length;
  const NAV = [{
    key: "dashboard",
    icon: "📊",
    label: "대시보드"
  }, {
    key: "employees",
    icon: "👥",
    label: "직원 관리"
  }, {
    key: "leave",
    icon: "🗓️",
    label: "연차/휴가",
    badge: isAdmin ? pendingLeaves : 0
  }, {
    key: "leavecalc",
    icon: "📐",
    label: "연차 자동계산"
  }, {
    key: "attendance",
    icon: "📍",
    label: "근태 관리"
  }, {
    key: "salary",
    icon: "💰",
    label: "급여 관리"
  }, {
    key: "notices",
    icon: "📢",
    label: "공지사항",
    badge: unreadNotices
  }, {
    key: "accounts",
    icon: "🔑",
    label: "계정 관리"
  }, ...(isAdmin ? [{
    key: "orgsettings",
    icon: "⚙️",
    label: "조직 설정"
  }, {
    key: "export",
    icon: "💾",
    label: "데이터 관리"
  }] : [])];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      minHeight: "100vh",
      background: "#f1f5f9",
      fontFamily: "'Noto Sans KR','Apple SD Gothic Neo',sans-serif"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: sidebarOpen ? 220 : 64,
      background: "#0f172a",
      flexShrink: 0,
      display: "flex",
      flexDirection: "column",
      transition: "width 0.2s",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 16px 16px",
      borderBottom: "1px solid #1e293b",
      display: "flex",
      alignItems: "center",
      gap: 10,
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      background: "#f59e0b",
      borderRadius: 9,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 16,
      flexShrink: 0
    }
  }, "\uD83C\uDFE2"), sidebarOpen && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff",
      fontWeight: 900,
      fontSize: 14
    }
  }, "\uB354\uCC28\uB3CC HR"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#475569",
      fontSize: 10
    }
  }, "\uC778\uC0AC\uAD00\uB9AC \uC2DC\uC2A4\uD15C"))), /*#__PURE__*/React.createElement("nav", {
    style: {
      flex: 1,
      padding: "12px 8px"
    }
  }, NAV.map(n => {
    const active = activeMenu === n.key;
    return /*#__PURE__*/React.createElement("button", {
      key: n.key,
      onClick: () => setActiveMenu(n.key),
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 10px",
        borderRadius: 9,
        border: "none",
        cursor: "pointer",
        marginBottom: 3,
        whiteSpace: "nowrap",
        background: active ? "#1e293b" : "transparent",
        color: active ? "#f59e0b" : "#94a3b8",
        fontWeight: active ? 700 : 400,
        fontSize: 13
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 17,
        flexShrink: 0
      }
    }, n.icon), sidebarOpen && /*#__PURE__*/React.createElement("span", null, n.label), n.badge > 0 && sidebarOpen && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: "auto",
        background: "#ef4444",
        color: "#fff",
        borderRadius: 99,
        fontSize: 10,
        fontWeight: 800,
        padding: "1px 6px"
      }
    }, n.badge));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 10px",
      borderTop: "1px solid #1e293b"
    }
  }, sidebarOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: currentUser.name,
    size: 30
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff",
      fontSize: 12,
      fontWeight: 700
    }
  }, currentUser.name), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#475569",
      fontSize: 10
    }
  }, isAdmin ? "관리자" : "일반직원"))), /*#__PURE__*/React.createElement("button", {
    onClick: () => firebase.auth().signOut(),
    style: {
      width: "100%",
      padding: "8px",
      borderRadius: 8,
      border: "none",
      background: "#1e293b",
      color: "#94a3b8",
      fontSize: 11,
      fontWeight: 600,
      cursor: "pointer"
    }
  }, sidebarOpen ? "로그아웃" : "⬅"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderBottom: "1px solid #e2e8f0",
      padding: "12px 24px",
      display: "flex",
      alignItems: "center",
      gap: 14,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setSidebarOpen(p => !p),
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: 18,
      color: "#64748b",
      padding: "4px 6px",
      borderRadius: 6
    }
  }, "\u2630"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 16,
      color: "#0f172a"
    }
  }, NAV.find(n => n.key === activeMenu)?.icon, " ", NAV.find(n => n.key === activeMenu)?.label), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      padding: "2px 8px",
      borderRadius: 99,
      fontWeight: 700,
      background: syncStatus === "saving" ? "#fef3c7" : syncStatus === "saved" ? "#d1fae5" : syncStatus === "error" ? "#fee2e2" : "transparent",
      color: syncStatus === "saving" ? "#92400e" : syncStatus === "saved" ? "#065f46" : syncStatus === "error" ? "#991b1b" : "transparent"
    }
  }, syncStatus === "saving" ? "저장 중..." : syncStatus === "saved" ? "저장됨" : syncStatus === "error" ? "오류" : ""), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "#94a3b8"
    }
  }, new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: "auto",
      padding: 24
    }
  }, activeMenu === "dashboard" && /*#__PURE__*/React.createElement(Dashboard, {
    employees: employees,
    leaves: leaves,
    attendance: attendance,
    salary: salary,
    currentUser: currentUser
  }), activeMenu === "employees" && /*#__PURE__*/React.createElement(EmployeeList, {
    employees: employees,
    setEmployees: setEmployeesFs,
    leaves: leaves,
    currentUser: currentUser,
    accounts: accounts,
    setAccounts: setAccountsFs,
    settings: settings,
    db: db,
    auth: firebase.auth()
  }), activeMenu === "leave" && /*#__PURE__*/React.createElement(LeaveManagement, {
    employees: employees,
    leaves: leaves,
    setLeaves: setLeavesFs,
    currentUser: currentUser
  }), activeMenu === "leavecalc" && /*#__PURE__*/React.createElement(LeaveCalculator, {
    employees: employees,
    leaves: leaves
  }), activeMenu === "attendance" && /*#__PURE__*/React.createElement(AttendanceManagement, {
    employees: employees,
    attendance: attendance,
    setAttendance: setAttendanceFs,
    currentUser: currentUser
  }), activeMenu === "salary" && /*#__PURE__*/React.createElement(SalaryManagement, {
    employees: employees,
    salary: salary,
    setSalary: setSalaryFs,
    currentUser: currentUser
  }), activeMenu === "notices" && /*#__PURE__*/React.createElement(NoticeBoard, {
    notices: notices,
    setNotices: setNoticesFs,
    currentUser: currentUser
  }), activeMenu === "accounts" && /*#__PURE__*/React.createElement(AccountManagement, {
    accounts: accounts,
    setAccounts: setAccountsFs,
    employees: employees,
    currentUser: currentUser,
    auth: firebase.auth(),
    db: db
  }), activeMenu === "orgsettings" && isAdmin && /*#__PURE__*/React.createElement(OrgSettings, {
    settings: settings,
    setSettings: setSettingsFs
  }), activeMenu === "export" && isAdmin && /*#__PURE__*/React.createElement(ExcelExport, {
    employees: employees,
    leaves: leaves,
    attendance: attendance,
    salary: salary,
    accounts: accounts,
    notices: notices,
    onRestore: async d => {
      if (d.employees) for (const e of d.employees) {
        const {
          id,
          ...r
        } = e;
        await db.collection("employees").doc(String(id)).set(r);
      }
      if (d.leaves) for (const e of d.leaves) {
        const {
          id,
          ...r
        } = e;
        await db.collection("leaves").doc(String(id)).set(r);
      }
      if (d.attendance) for (const e of d.attendance) {
        const {
          id,
          ...r
        } = e;
        await db.collection("attendance").doc(String(id)).set(r);
      }
      if (d.salary) for (const e of d.salary) {
        const {
          id,
          ...r
        } = e;
        await db.collection("salary").doc(String(id)).set(r);
      }
      if (d.notices) for (const e of d.notices) {
        const {
          id,
          ...r
        } = e;
        await db.collection("notices").doc(String(id)).set(r);
      }
      if (d.settings) await db.collection("settings").doc("org").set(d.settings);
      alert("[완료] 복구 완료! Firestore에 데이터가 업로드되었습니다.");
    }
  }))));
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
