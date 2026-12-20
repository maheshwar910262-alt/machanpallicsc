
export const courseCategories = [
  {
    id: "it-sector",
    title: "IT Sector Courses",
    subtitle: "Build your IT skills and explore career opportunities",
    mode: "Online & Offline",
    icon: "💻",
    courses: [
      {
        id: "data-analytics",
        title: "Data Analytics",
        icon: "📊",
        description: "Learn to work with data, reports and business insights.",
        topics: ["Excel", "SQL", "Python Basics", "Power BI", "Data Visualization"],
      },
      {
        id: "power-bi",
        title: "Power BI",
        icon: "📈",
        description: "Learn dashboards, reports and data visualization.",
        topics: ["Power BI Desktop", "Power Query", "DAX Basics", "Reports", "Dashboards"],
      },
      {
        id: "microsoft-fabric",
        title: "Microsoft Fabric",
        icon: "☁️",
        description: "Explore Microsoft's unified data analytics platform.",
        topics: ["Fabric Overview", "Data Engineering", "Lakehouse", "Data Warehouse", "Power BI"],
      },
      {
        id: "sql-server",
        title: "SQL Server",
        icon: "🗄️",
        description: "Learn database concepts and SQL queries.",
        topics: ["Database Basics", "Tables", "SQL Queries", "Joins", "Stored Procedures"],
      },
      {
        id: "msbi",
        title: "MSBI",
        icon: "📉",
        description: "Explore Microsoft Business Intelligence tools.",
        topics: ["SSIS", "SSAS", "SSRS", "ETL Concepts", "Reporting"],
      },
      {
        id: "power-apps",
        title: "Power Apps",
        icon: "📱",
        description: "Learn to build business applications with low-code tools.",
        topics: ["App Basics", "Canvas Apps", "Forms", "Data Connections", "App Design"],
      },
      {
        id: "power-automate",
        title: "Power Automate",
        icon: "⚙️",
        description: "Learn workflow automation and business process automation.",
        topics: ["Flow Basics", "Automated Flows", "Approvals", "Connectors", "Workflow Design"],
      },
    ],
  },
  {
    id: "business-loan",
    title: "Business & Loan Courses",
    subtitle: "Learn practical skills for business and self-employment",
    mode: "Online Only",
    icon: "🏢",
    courses: [
      {
        id: "usha-sewing-machine",
        title: "Usha Sewing Machine",
        icon: "🧵",
        description: "Learn sewing machine skills and related practical knowledge.",
        topics: ["Machine Introduction", "Basic Operation", "Stitching Basics", "Maintenance"],
      },
      {
        id: "electric-meter",
        title: "Electric Meter",
        icon: "⚡",
        description: "Learn basic concepts related to electric meters.",
        topics: ["Meter Introduction", "Meter Types", "Basic Concepts", "Safety Awareness"],
      },
      {
        id: "solar-installation",
        title: "Solar Installation",
        icon: "☀️",
        description: "Explore solar energy and basic installation concepts.",
        topics: ["Solar Energy Basics", "Solar Panels", "System Components", "Safety Awareness"],
      },
      {
  id: "usha-sewing-machine",
  title: "Usha Sewing Machine Certificate Course",
  description:
    "Learn sewing machine basics, fabric cutting, measurements and tailoring skills. Explore certificate and self-employment opportunities.",
  category: "Skill Development",
  mode: "Online",
  icon: "🧵",
},
{
  id: "solar-installation",
  title: "Solar Panel Installation Technician Course",
  description:
    "Learn solar energy basics, solar PV components, site inspection, installation, electrical safety, testing and maintenance.",
  category: "Skill Development",
  mode: "Online",
  icon: "☀️",
}
    ],
  },
];

export function getCourseById(courseId) {
  for (const category of courseCategories) {
    const course = category.courses.find((item) => item.id === courseId);

    if (course) {
      return { ...course, category: category.title, mode: category.mode };
    }
  }

  return null;
}
