export interface ProjectLink {
  href: string;
  label: string;
  icon: string;
  newTab?: boolean;
}

export interface Project {
  title: string;
  status: string;
  description: string;
  icon: string;
  preview?: string;
  tech: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    title: "MiFactu",
    status: "In Production",
    icon: "fas fa-file-invoice",
    preview: "/previews/mifactu.jpg",
    description:
      "Electronic billing platform developed for freelancers and businesses, focused on simplifying digital invoice issuance complying with local regulations. Participated in the web system and Flutter mobile app development, working on API integration, user management and real-time billing modules. Allows issuing, managing and sending invoices from any device.",
    tech: ["Flutter", "API REST", "Web App", "Mobile", "Real-time"],
    links: [
      { href: "https://mifactu.com.py/", label: "Demo", icon: "fas fa-external-link-alt", newTab: true },
    ],
  },
  {
    title: "COARCO",
    status: "In Progress",
    icon: "fas fa-building",
    preview: "/previews/coarco.jpg",
    description:
      "ERP system oriented to business management, where I participated in the development of internal modules such as billing, operational management and process automation. Also worked on system integrations and automations to optimize administrative workflows, improving efficiency in business processes. The project includes modular and scalable architecture for different business areas.",
    tech: ["ERP", "Node.js", "Automation", "API REST", "Modular"],
    links: [
      { href: "https://coarco.com.py/", label: "Demo", icon: "fas fa-external-link-alt", newTab: true },
      { href: "/coarco", label: "View Details", icon: "fas fa-file-alt" },
    ],
  },
  {
    title: "Dulcesar",
    status: "Live",
    icon: "fas fa-store",
    preview: "/previews/dulcesar.jpg",
    description:
      "Public website for Dul-Cesar, a Paraguayan food brand since 1982. Built with Astro and Tailwind CSS: product catalog, brand story, recipes and contact, shipped as a fast static site.",
    tech: ["Astro", "Tailwind CSS", "TypeScript"],
    links: [
      { href: "https://dulcesar-web.vercel.app/", label: "Demo", icon: "fas fa-external-link-alt", newTab: true },
      { href: "https://github.com/ianclerr/dulcesar-web", label: "Code", icon: "fab fa-github", newTab: true },
    ],
  },
  {
    title: "Culzoni Perforaciones",
    status: "Live",
    icon: "fas fa-bullhorn",
    preview: "/previews/culzoni.jpg",
    description:
      "Website, SEO, Google Business Profile, Google Maps, and Facebook for Culzoni Perforaciones, a water-well drilling company in Paraguay. I also set up and managed the Meta ad campaigns. In three days, views went from 60 to 1,000, and about 20 people wrote asking for an artesian well.",
    tech: ["Astro", "SEO", "Google Maps", "Facebook", "Meta Ads"],
    links: [
      { href: "https://culzoni-perforaciones.vercel.app/", label: "Demo", icon: "fas fa-external-link-alt", newTab: true },
      { href: "https://www.facebook.com/profile.php?id=100086731211353", label: "Facebook", icon: "fab fa-facebook", newTab: true },
      { href: "https://maps.app.goo.gl/XwmC52fs7ypzxtA9A", label: "Maps", icon: "fas fa-map-marker-alt", newTab: true },
    ],
  },
  {
    title: "Hidrocap Perforaciones",
    status: "Live",
    icon: "fas fa-tint",
    preview: "/previews/hidrocap.jpg",
    description:
      "Website, SEO, Google Business Profile, and Google Maps for Hidrocap Perforaciones, a water-well drilling company in Villa Elisa, Paraguay. The company has more than 40 years of work, more than 15,000 wells, and drills up to 130 meters across Paraguay, including the Chaco. The site also links Facebook, Instagram, and WhatsApp.",
    tech: ["Astro", "SEO", "Google Maps", "Facebook", "Instagram"],
    links: [
      { href: "https://hidrocap-perforaciones.vercel.app/", label: "Demo", icon: "fas fa-external-link-alt", newTab: true },
      { href: "https://www.facebook.com/hidrocap.perforaciones", label: "Facebook", icon: "fab fa-facebook", newTab: true },
      { href: "https://www.instagram.com/hidrocap_perforaciones/", label: "Instagram", icon: "fab fa-instagram", newTab: true },
      { href: "https://maps.app.goo.gl/wVgVoSkAhdnsHi8XA", label: "Maps", icon: "fas fa-map-marker-alt", newTab: true },
    ],
  },
];
