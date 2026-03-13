export interface NavItem {
  title: string;
  href?: string;
  items?: NavItem[];
}

export const navigationData: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About Us",
    items: [
      { title: "Institutional Development Plan", href: "/about/idp" },
      { title: "Accreditation Ranking Status", href: "/about/accreditation" },
      { title: "Recognition / Approval", href: "/about/recognition" },
      { title: "Annual Reports", href: "/about/reports" },
    ],
  },
  {
    title: "Administration",
    items: [
      { title: "Chancellor", href: "/administration/chancellor" },
      { title: "Vice-Chancellor", href: "/administration/vice-chancellor" },
      { title: "Registrar", href: "/administration/registrar" },
      { title: "Principal", href: "/administration/principal" },
      { title: "Finance-Officer", href: "/administration/finance-officer" },
      { title: "Controller-of-Examination", href: "/administration/controller-examination" },
      { title: "Ombudsperson", href: "/administration/ombudsperson" },
      { title: "BoS/Executive Council", href: "/administration/bos-executive-council" },
      { title: "Internal Complaint Committee", href: "/administration/icc" },
      { title: "Academic Leadership", href: "/administration/academic-leadership" },
      { title: "Committee Members", href: "/administration/committee-members" },
      { title: "Administrative Staff", href: "/administration/administrative-staff" },
    ],
  },
  {
    title: "Academics",
    items: [
      { title: "Academic Courses", href: "/academics/courses" },
      { title: "Academic Calendar", href: "/academics/calendar" },
      { title: "Departments", href: "/academics/departments" },
      { title: "Faculties", href: "/academics/faculties" },
      { title: "Statutes and Ordinances", href: "/academics/statutes-ordinances" },
      { title: "IQAC", href: "/academics/iqac" },
      { title: "Library", href: "/academics/library" },
      { title: "Academic Collaborations", href: "/academics/collaborations" },
    ],
  },
  {
    title: "Admission & Fee",
    items: [
      { title: "Prospectus", href: "/admission/prospectus" },
      { title: "Admission Process and Guidelines", href: "/admission/guidelines" },
      { title: "Fee Refund", href: "/admission/fee-refund" },
    ],
  },
  {
    title: "Research",
    items: [
      { title: "Research Development Cell", href: "/research/rdc" },
      { title: "Entrepreneurship Cell", href: "/research/ec" },
    ],
  },
  {
    title: "Student Life",
    items: [
      { title: "Sports Facilities", href: "/student-life/sports" },
      { title: "NCC/NSS", href: "/student-life/ncc-nss" },
      { title: "Hostel Details", href: "/student-life/hostel" },
      { title: "Grievance Redressal Committee", href: "/student-life/grievance" },
      { title: "Health Facilities", href: "/student-life/health" },
      { title: "Anti Ragging Cell", href: "/student-life/anti-ragging" },
      { title: "Equal Opportunity Cell", href: "/student-life/equal-opportunity" },
      { title: "Facilities for Differently - Abled", href: "/student-life/differently-abled" },
    ],
  },
  {
    title: "Alumni",
    href: "/alumni",
  },
  {
    title: "Information Center",
    items: [
      { title: "RTI", href: "/information-center/rti" },
      { title: "Circular and Notices", href: "/information-center/notices" },
      { title: "Newsletters", href: "/information-center/newsletters" },
      { title: "News Recent Events & Achievements", href: "/information-center/events" },
    ],
  },
  {
    title: "Gallery",
    href: "/gallery",
  },
  {
    title: "Contact Us",
    href: "/contact",
  },
];
