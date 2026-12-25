import { type Bullet } from "@/typing/interfaces";
import { type Detail } from "@/typing/interfaces";
import { type ExpertiseItem } from "@/typing/interfaces";
import { type MoreInfoTextContent } from "@/typing/interfaces";
import { type SolutionItem } from "@/typing/interfaces";
import { FaLightbulb, FaGlasses, FaGraduationCap, FaChartBar, FaCloud, FaPlug } from "react-icons/fa6";
import { FaLayerGroup } from "react-icons/fa6";
import { FaDatabase } from "react-icons/fa6";
import { FaShieldHalved } from "react-icons/fa6";
import { MdSecurity } from "react-icons/md";
import { FaGaugeHigh } from "react-icons/fa6";
import { MdSpeed } from "react-icons/md";
import { FaMobileScreen } from "react-icons/fa6";
import { FaUniversalAccess } from "react-icons/fa6";
import { FaPenToSquare } from "react-icons/fa6";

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
import process_8 from "@/assets/images/process_8.jpeg";
import process_9 from "@/assets/images/process_9.jpeg";

const moreInfoPoints: MoreInfoTextContent[] = [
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
    titleShort: "Custom Web Apps",
    titleFull: "Custom Web Applications",
    text: "We design and build full-stack web apps from scratch—handling user authentication, database architecture, and clean interfaces so you launch with software you own outright.",
    tag: "WEB APPS",
    alt: "Workspace showing a brand design system displayed on a desktop monitor, with color palettes, logo variations, and supporting materials arranged on a desk."
  },
  { 
    // img: solution_2,
    // img: solution_2a,
    img: solution_2b,
    titleShort: "Rebuilds & Modernization",
    titleFull: "Rebuilds & Modernization",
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
    titleShort: "Internal Tools",
    titleFull: "Internal Tools & Admin Systems",
    text: "We design and build internal dashboards, admin panels, and operational tools that replace clunky spreadsheets, reduce manual entry, and fit how your team actually works.",
    tag: "OPERATIONS",
    alt: "Internal business dashboard displayed on a desktop monitor, showing charts, task lists, and performance metrics in a modern workspace."
  },
  { 
    // img: solution_4,
    // img: solution_4a,
    img: solution_4b,
    titleShort: "Workflow Automation",
    titleFull: "Workflow & System Automation",
    text: "We automate repetitive business processes and connect your existing databases, payment systems, and third-party tools—eliminating manual handoffs and keeping data in sync.",
    tag: "AUTOMATION",
    alt: "Desktop monitor displaying a sales and workflow automation dashboard with process flows, charts, and activity summaries in a modern workspace."
  }
];

const details: Detail[] = [
  {
    heading: "Plan & Build",
    lead: "Every project starts with understanding how your business actually runs. From there, we plan the right solution and build it with you, not just for you.",
    bullets: [
      {
        headingShort: "Discovery First:",
        headingFull: "Discovery First:",
        blurb: "We map your workflows, tools and goals before writing any code, so scope, timeline and cost are clear from the start.",
      },
      {
        headingShort: "Built With Your Input:",
        headingFull: "Built With Your Input:",
        blurb: "Regular check-ins and early access to working software mean you give feedback while it's taking shape, not after it's finished.",
      },
    ],
    // img: detailsImg_1,
    img: process_8,
    imgDesc: "description of first details image"
  },
  {
    heading: "Launch & Support",
    lead: "Launch is a milestone, not the finish line. We get your software live with minimal disruption and stay available to keep it running and improving.",
    bullets: [
      {
        headingShort: "Smooth Rollout:",
        headingFull: "Smooth Rollout:",
        blurb: "We deploy into your existing setup, carefully migrate your data, and make sure your team is ready on day one.",
      },
      {
        headingShort: "Ongoing Support:",
        headingFull: "Ongoing Support:",
        blurb: "Optional support plans cover fixes, security updates and new features as your business grows.",
      },
    ],
    // img: detailsImg_2,
    img: process_9,
    imgDesc: "description of second details image"
  }
];

const expertise: ExpertiseItem[] = [
  {
    // Icon: FaLightbulb,
    Icon: FaLayerGroup,
    iconClassModifier: "full-stack",
    name: "Full-Stack Development",
    desc: "Every layer, from database to interface, built to work together with one point of contact."
  },
  {
    // Icon: MdMonitor,
    Icon: FaDatabase,
    iconClassModifier: "database",
    name: "Database Design",
    desc: "Data structured to be fast, accurate and reliable as your records and your users grow."
  },
  {
    // Icon: PiWifiMediumBold,
    Icon: FaPlug,
    iconClassModifier: "api",
    name: "Integrations & APIs",
    desc: "Your CRM, payment provider and third-party tools, connected so data flows without retyping."
  },
  {
    // Icon: TbSettingsFilled,
    Icon: FaCloud,
    iconClassModifier: "cloud",
    name: "Cloud Deployment",
    desc: "Reliable hosting, automated deployments and backups that keep your software up and safe."
  },
  {
    // Icon: FaGlasses,
    // Icon: FaShieldHalved,
    Icon: MdSecurity,
    iconClassModifier: "security",
    name: "Access Control",
    desc: "Secure logins, user permissions and protected data, built in from the start, not bolted on."
  },
  {
    // Icon: FaGraduationCap,
    // Icon: FaGaugeHigh,
    Icon: MdSpeed,
    iconClassModifier: "performance",
    name: "Performance",
    desc: "Fast pages and lean code today, with architecture ready for continuous user growth."
  },
  {
    // Icon: FaChartBar,
    Icon: FaMobileScreen,
    iconClassModifier: "responsive",
    name: "Responsive Interfaces",
    desc: "intuitive and responsive layouts that look and work equally well on any desktop, tablet or phone."
  },
  {
    // Icon: FaCloud,
    // Icon: FaUniversalAccess,
    Icon: FaPenToSquare,
    iconClassModifier: "content",
    name: "Content Management",
    desc: "Intuitive admin tools that let you update your content and data without calling a developer."
  }
];

const values: Bullet[] = [
  {
    headingShort: "No Surprises", 
    headingFull: "No Surprises", 
    blurb: "Honest estimates, plain-language updates and early warnings, so you always know where things stand." 
  },
  {
    headingShort: "Only What You Need", 
    headingFull: "Only What You Need", 
    blurb: "We build what solves the problem, not what pads the invoice, and tell you when simpler is better." 
  },
  {
    headingShort: "Yours to Keep", 
    headingFull: "Yours to Keep", 
    blurb: "Your code, your data and your accounts belong to you, so you're never locked in or left stranded." 
  }
];

const NEWSLETTER_SIGNUP_SUCCESS_MESSAGE = "Newsletter subscription confirmation sent!"

export { 
  details,
  expertise,
  moreInfoPoints,
  solutions,
  values,
  NEWSLETTER_SIGNUP_SUCCESS_MESSAGE,
 };
