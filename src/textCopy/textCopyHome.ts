import { type Bullet } from "@/typing/interfaces";
import { type Detail } from "@/typing/interfaces";
import { type ExpertiseItem } from "@/typing/interfaces";
import { type MoreInfoText } from "@/typing/interfaces";
import { type SolutionItem } from "@/typing/interfaces";
import { FaLightbulb, FaGlasses, FaGraduationCap, FaChartBar, FaCloud } from "react-icons/fa6";
import { MdMonitor } from "react-icons/md";
import { PiWifiMediumBold } from "react-icons/pi";
import { TbSettingsFilled } from "react-icons/tb";
import detailsImg_1 from "@/assets/images/details-1.jpg";
import detailsImg_2 from "@/assets/images/details-2.jpg";
import solution_1 from "@/assets/images/solution-1.jpg";
import solution_1a from "@/assets/images/solution-1a.jpeg";
import solution_1b from "@/assets/images/solution-1b.jpeg";
import solution_1c from "@/assets/images/solution-1c.jpeg";
import solution_2 from "@/assets/images/solution-2.jpg";
import solution_2a from "@/assets/images/solution-2a.jpeg";
import solution_2b from "@/assets/images/solution-2b.jpeg";
import solution_3 from "@/assets/images/solution-3.jpg";
import solution_3a from "@/assets/images/solution-3a.jpeg";
import solution_3b from "@/assets/images/solution-3b.jpeg";
import solution_3c from "@/assets/images/solution-3c.jpeg";
import solution_3d from "@/assets/images/solution-3d.jpeg";
import solution_3e from "@/assets/images/solution-3e.jpeg";
import solution_4 from "@/assets/images/solution-4.jpg";
import solution_4a from "@/assets/images/solution-4a.jpeg";
import solution_4b from "@/assets/images/solution-4b.jpeg";

const moreInfoPoints: MoreInfoText[] = [
  {
    titleShort: "Workflow Fit:",
    titleFull: "Built Around Your Workflow:",
    description: "Connect your software with the tools, CRMs, and payment systems you already use."
  },
  {
    titleShort: "Direct Collaboration::",
    titleFull: "Direct Developer Collaboration:",
    description: "Work directly with the developer designing, building, and deploying your application."
  },
];

const solutions: SolutionItem[] = [
    { 
    // img: solution_1,
    // img: solution_1a,
    // img: solution_1b,
    img: solution_1c,
    shortTitle: "Custom Web Apps",
    fullTitle: "Custom Web Applications",
    text: "We design and build full-stack web apps from scratch—handling user authentication, database architecture, and clean interfaces so you launch with software you own outright.",
    tag: "WEB APPS",
    alt: "Workspace showing a brand design system displayed on a desktop monitor, with color palettes, logo variations, and supporting materials arranged on a desk."
  },
  { 
    // img: solution_2,
    // img: solution_2a,
    img: solution_2b,
    shortTitle: "Rebuilds & Modernization",
    fullTitle: "Rebuilds & Modernization",
    text: "We re-architect slow, brittle, or outgrown web apps into fast, maintainable modern software—upgrading your stack without disrupting live users or losing data.",
    tag: "MODERNIZATION",
    alt: "Person using a laptop and smartphone showing customer-facing web and mobile applications, with product browsing and ordering interfaces displayed on both screens."
  },
  { 
    // img: solution_3,
    // img: solution_3a,
    // img: solution_3b,
    // img: solution_3c,
    // img: solution_3d,
    img: solution_3e,
    shortTitle: "Internal Tools",
    fullTitle: "Internal Tools & Admin Systems",
    text: "We design and build internal dashboards, admin panels, and operational tools that replace clunky spreadsheets, reduce manual entry, and fit how your team actually works.",
    tag: "OPERATIONS",
    alt: "Internal business dashboard displayed on a desktop monitor, showing charts, task lists, and performance metrics in a modern workspace."
  },
  { 
    // img: solution_4,
    // img: solution_4a,
    img: solution_4b,
    shortTitle: "Workflow Automation",
    fullTitle: "Workflow & System Automation",
    text: "We automate repetitive business processes and connect your existing databases, payment systems, and third-party tools—eliminating manual handoffs and keeping data in sync.",
    tag: "AUTOMATION",
    alt: "Desktop monitor displaying a sales and workflow automation dashboard with process flows, charts, and activity summaries in a modern workspace."
  }
];

const details: Detail[] = [
  {
    heading: "Evaluation & Deployment",
    lead: "We offer comprehensive evaluation and deployment services to ensure a smooth and successful implementation of our software solutions.",
    bullets: [
      {
        headingShort: "Evaluation:",
        headingFull: "Evaluation & Deployment:",
        blurb: "We tailor our solutions to align with your unique business needs",
      },
      {
        headingShort: "Integration:",
        headingFull: "Seamless Integration:",
        blurb: "Our team ensures smooth integration of the software into your existing infrastructure, minimizing disruptions",
      },
    ],
    img: detailsImg_1,
    imgDesc: "description of first details image"
  },
  {
    heading: "Maintenance & Support",
    lead: "We provide comprehensive maintenance and support services to ensure the smooth and uninterrupted operation of your software solutions.",
    bullets: [
      {
        headingShort: "Active Maintenance:",
        headingFull: "Proactive Maintenance:",
        blurb: "We proactively monitor and maintain your software solutions to prevent issues and optimize performance.",
      },
      {
        headingShort: "Timely Updates:",
        headingFull: "Timely Updates:",
        blurb: "We ensure your software is up to date with the latest features, security patches, and enhancements.",
      },
    ],
    img: detailsImg_2,
    imgDesc: "description of second details image"
  }
];

const expertise: ExpertiseItem[] = [
  {
    Icon: FaLightbulb,
    iconClassModifier: "bulb",
    name: "Flexible Services",
    desc: "We adapt to your needs with agile, scalable, and cost-effective solutions tailored to your business."
  },
  {
    Icon: MdMonitor,
    iconClassModifier: "monitor",
    name: "Modern Web Apps",
    desc: "We build responsive, high-performance web applications that provide a seamless user experience across all devices."
  },
  {
    Icon: PiWifiMediumBold,
    iconClassModifier: "wifi",
    name: "Connectivity",
    desc: "We ensure your systems are connected, secure, and efficient through smart integrations and APIs."
  },
  {
    Icon: TbSettingsFilled,
    iconClassModifier: "settings",
    name: "Automation",
    desc: "We streamline operations by automating repetitive processes to boost productivity and reduce costs."
  },
  {
    Icon: FaGlasses,
    iconClassModifier: "glasses",
    name: "Insight & Strategy",
    desc: "We analyze and interpret data to give you clear insights for smarter decision-making."
  },
  {
    Icon: FaGraduationCap,
    iconClassModifier: "learning",
    name: "Continuous Learning",
    desc: "Our team constantly evolves with the latest technologies to deliver innovative solutions."
  },
  {
    Icon: FaChartBar,
    iconClassModifier: "analytics",
    name: "Data Analytics",
    desc: "We turn raw data into actionable insights that drive measurable results."
  },
  {
    Icon: FaCloud,
    iconClassModifier: "cloud",
    name: "Cloud Solutions",
    desc: "We architect scalable cloud solutions that support your business growth and resilience."
  }
];

const values: Bullet[] = [
  {
    headingShort: "Corporate Value One", 
    headingFull: "Longer Corporate Value One", 
    blurb: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus qui ad totam temporibus fuga officiis?" 
  },
  {
    headingShort: "Corporate Value Two", 
    headingFull: "Longer Corporate Value Two", 
    blurb: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus qui ad totam temporibus fuga officiis?" 
  },
  {
    headingShort: "Corporate Value Three", 
    headingFull: "Longer Corporate Value Three", 
    blurb: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus qui ad totam temporibus fuga officiis?" 
  }
];

export { 
  details,
  expertise,
  moreInfoPoints,
  solutions,
  values
 };
