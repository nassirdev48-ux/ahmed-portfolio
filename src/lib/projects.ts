export type PortfolioProject = {
  slug: string;
  name: string;
  category: string;
  status: "Live" | "In Development";
  description: string;
  overview: string;
  technologies: string[];
  features: string[];
  architecture: {
    title: string;
    description: string;
  }[];
  contributions: string[];
  screenshots: string[];
  color: string;
  url?: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "serve",
    name: "SERVE",
    category: "Service Marketplace",
    status: "Live",
    color: "#4ade80",
    url: "https://serve.co.ke/",
    description:
      "Connecting customers with professional service providers through a modern digital marketplace.",
    overview:
      "SERVE is a full-stack service marketplace designed to simplify how customers discover, communicate with and request services from professional providers. The platform brings service discovery, provider management, messaging and customer support into one digital experience.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "AWS",
      "Nginx",
      "WebSockets",
      "JWT",
    ],

    features: [
      "Customer and service provider accounts",
      "Service discovery and search",
      "Service request management",
      "Provider profiles and portfolios",
      "Quotation management",
      "Real-time messaging",
      "Notifications",
      "Customer support ticket system",
      "Provider verification",
      "Role-based access control",
    ],

    architecture: [
      {
        title: "Frontend",
        description:
          "Responsive Next.js application built with TypeScript, React and Tailwind CSS.",
      },
      {
        title: "Backend",
        description:
          "Django REST Framework API handling authentication, marketplace operations and business logic.",
      },
      {
        title: "Database",
        description:
          "PostgreSQL relational database for users, services, requests, quotations and other platform records.",
      },
      {
        title: "Real-time Communication",
        description:
          "Django Channels and WebSockets supporting real-time communication.",
      },
      {
        title: "Cloud Infrastructure",
        description:
          "AWS Amplify, EC2, RDS and S3, with Nginx providing reverse proxy and HTTPS support.",
      },
    ],

    contributions: [
      "Designed and developed the full-stack application.",
      "Implemented REST APIs and authentication.",
      "Developed customer and provider dashboards.",
      "Implemented marketplace workflows and messaging.",
      "Configured cloud infrastructure and production deployment.",
      "Developed customer support and notification systems.",
    ],

    screenshots: [
      "/images/projects/serv1.png",
      "/images/projects/serve2.png",
      "/images/projects/serve3.png",
      "/images/projects/serve4.png",
    ],
  },

  {
    slug: "rahland",
    name: "Rahland",
    category: "Real Estate Platform",
    status: "Live",
    color: "#60a5fa",
    url: "https://rahland.co.ke/",

    description:
      "A modern digital platform focused on property discovery and real estate services.",

    overview:
      "Rahland provides a digital experience for discovering properties and accessing real estate services. The project focuses on presenting property information through a modern, accessible and responsive web interface.",

    technologies: [
      "Full-Stack Development",
      "Web Development",
      "Responsive Design",
    ],

    features: [
      "Property discovery",
      "Property information presentation",
      "Real estate service information",
      "Responsive web interface",
      "Mobile-friendly navigation",
    ],

    architecture: [
      {
        title: "User Interface",
        description:
          "Responsive web pages designed to make property information accessible across different devices.",
      },
      {
        title: "Application Structure",
        description:
          "Organized application components supporting property discovery and real estate content.",
      },
    ],

    contributions: [
      "Developed the web application.",
      "Designed responsive user interfaces.",
      "Implemented property presentation and navigation.",
      "Contributed to production deployment.",
    ],

    screenshots: [
      "/images/projects/rahland1.png",
      "/images/projects/rahland2.png",
      "/images/projects/rahland3.png",
      "/images/projects/rahland4.png",
    ],
  },

  {
    slug: "stayhub",
    name: "StayHub",
    category: "Property Booking Platform",
    status: "In Development",
    color: "#c084fc",

    description:
      "A property listing and booking marketplace connecting hosts with guests.",

    overview:
      "StayHub is a property management and accommodation booking platform designed to help hosts publish and manage their properties while allowing guests to discover and book accommodation.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Matrix",
    ],

    features: [
      "Host and guest accounts",
      "Property listing management",
      "Property image uploads",
      "Property publishing",
      "Accommodation discovery",
      "Booking management",
      "Encrypted messaging under development",
    ],

    architecture: [
      {
        title: "Frontend",
        description:
          "Next.js application supporting property discovery, host dashboards and booking interfaces.",
      },
      {
        title: "Backend",
        description:
          "Django REST Framework APIs for accounts, properties and bookings.",
      },
      {
        title: "Database",
        description:
          "PostgreSQL database managing property and booking records.",
      },
      {
        title: "Messaging",
        description:
          "Matrix-based encrypted communication integration under development.",
      },
    ],

    contributions: [
      "Designed the marketplace architecture.",
      "Developed property management APIs.",
      "Implemented property publishing and image management.",
      "Developed booking workflows.",
      "Worked on encrypted messaging integration.",
    ],

    screenshots: [],
  },

  {
    slug: "betaspecs",
    name: "Betaspecs Skincare",
    category: "E-commerce Platform",
    status: "In Development",
    color: "#f9a8d4",

    description:
      "A modern e-commerce platform for skincare and beauty products.",

    overview:
      "Betaspecs Skincare is a full-stack e-commerce application designed to provide customers with an intuitive online shopping experience and administrators with tools to manage products and store operations.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
    ],

    features: [
      "Product catalogue",
      "Product categories and brands",
      "Product image management",
      "Shopping cart",
      "Customer accounts",
      "Order management",
      "Wishlist",
      "Product reviews",
      "Promotions",
      "Store administration",
    ],

    architecture: [
      {
        title: "Storefront",
        description:
          "Responsive Next.js storefront for browsing and discovering skincare products.",
      },
      {
        title: "Commerce API",
        description:
          "Django REST Framework backend organized into modular commerce applications.",
      },
      {
        title: "Database",
        description:
          "PostgreSQL database supporting products, customers, orders and store operations.",
      },
      {
        title: "Administration",
        description:
          "Django administration interface for managing store data.",
      },
    ],

    contributions: [
      "Designed the e-commerce application architecture.",
      "Developed the storefront interface.",
      "Implemented backend commerce models.",
      "Configured PostgreSQL and Django administration.",
      "Developed modular backend applications.",
    ],

    screenshots: [],
  },

  {
    slug: "point-of-sale",
    name: "Point of Sale",
    category: "Desktop Business Software",
    status: "In Development",
    color: "#38bdf8",

    description:
      "An offline Windows desktop application for sales and inventory management.",

    overview:
      "Point of Sale is a desktop business management application designed for businesses that need reliable sales processing and inventory management without depending on a constant internet connection.",

    technologies: [
      "Python",
      "PySide6",
      "Qt",
      "SQLAlchemy",
      "SQLite",
      "ReportLab",
      "PyInstaller",
      "Inno Setup",
    ],

    features: [
      "Offline sales processing",
      "Product and inventory management",
      "Barcode search",
      "Shopping cart and checkout",
      "Cash and change calculations",
      "PDF receipt generation",
      "Sales reports",
      "CSV exports",
      "Staff management",
      "Role-based permissions",
      "Device-based software licensing",
      "Windows executable packaging",
    ],

    architecture: [
      {
        title: "Desktop Interface",
        description:
          "Native desktop graphical interface developed using PySide6 and Qt.",
      },
      {
        title: "Business Logic",
        description:
          "Modular Python services handling sales, authentication, reporting and licensing.",
      },
      {
        title: "Local Database",
        description:
          "SQLite with SQLAlchemy for persistent offline data storage.",
      },
      {
        title: "Distribution",
        description:
          "PyInstaller executable packaging with Inno Setup for Windows installation.",
      },
    ],

    contributions: [
      "Developed the desktop application from scratch.",
      "Implemented inventory and sales management.",
      "Developed authentication and staff permissions.",
      "Implemented PDF receipt generation and reporting.",
      "Developed device-based software licensing.",
      "Packaged the application as a Windows executable.",
    ],

    screenshots: [],
  },
];

export function getProject(slug: string) {
  return projects.find(
    (project) => project.slug === slug
  );
}