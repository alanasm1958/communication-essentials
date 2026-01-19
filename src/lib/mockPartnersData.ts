import type { Partner } from "./types";

export const mockPartnersData: Partner[] = [
  // Primary Clients (3)
  {
    id: "client-1",
    name: "Oxfam International",
    type: "client",
    country_id: null,
    description: "Humanitarian & Development - Inequality, poverty alleviation",
    email: "partnerships@oxfam.org",
    is_active: true,
  },
  {
    id: "client-2",
    name: "CARE International",
    type: "client",
    country_id: null,
    description: "Women & girls empowerment - Poverty & Social Justice",
    email: "info@care.org",
    is_active: true,
  },
  {
    id: "client-3",
    name: "World Vision International",
    type: "client",
    country_id: null,
    description: "Child well-being, community development",
    email: "partnerships@wvi.org",
    is_active: true,
  },

  // Kenya Universities (6)
  {
    id: "ke-uni-1",
    name: "University of Nairobi",
    type: "university",
    country_id: "KE",
    description: "Public University - Computing & Informatics",
    students_count: 84000,
    email: "partnerships@uonbi.ac.ke",
    is_active: true,
  },
  {
    id: "ke-uni-2",
    name: "Kenyatta University",
    type: "university",
    country_id: "KE",
    description: "Public University - Pure & Applied Sciences",
    students_count: 70000,
    email: "info@ku.ac.ke",
    is_active: true,
  },
  {
    id: "ke-uni-3",
    name: "Strathmore University",
    type: "university",
    country_id: "KE",
    description: "Private University - Information Technology, Business",
    students_count: 5000,
    email: "partnerships@strathmore.edu",
    is_active: true,
  },
  {
    id: "ke-uni-4",
    name: "Moi University",
    type: "university",
    country_id: "KE",
    description: "Public University - Information Sciences",
    students_count: 35000,
    email: "info@mu.ac.ke",
    is_active: true,
  },
  {
    id: "ke-uni-5",
    name: "Egerton University",
    type: "university",
    country_id: "KE",
    description: "Public University - Science, Engineering",
    students_count: 20000,
    email: "partnerships@egerton.ac.ke",
    is_active: true,
  },
  {
    id: "ke-uni-6",
    name: "Technical University of Kenya",
    type: "university",
    country_id: "KE",
    description: "Public University - Engineering & Technology",
    students_count: 12000,
    email: "info@tukenya.ac.ke",
    is_active: true,
  },

  // Kenya Other Partners
  {
    id: "ke-gov-1",
    name: "Ministry of ICT, Innovation and Youth Affairs",
    type: "government",
    country_id: "KE",
    description: "Policy coordination, oversight",
    is_active: true,
  },
  {
    id: "ke-hub-1",
    name: "iHub Nairobi",
    type: "innovation_hub",
    country_id: "KE",
    description: "Training venue, mentorship",
    is_active: true,
  },
  {
    id: "ke-hub-2",
    name: "Nailab Innovation Hub",
    type: "innovation_hub",
    country_id: "KE",
    description: "Startup incubation, training space",
    is_active: true,
  },

  // Senegal Universities (5)
  {
    id: "sn-uni-1",
    name: "Université Cheikh Anta Diop (UCAD)",
    type: "university",
    country_id: "SN",
    description: "Public University - Sciences & Technologies",
    students_count: 90000,
    email: "rectorat@ucad.edu.sn",
    is_active: true,
  },
  {
    id: "sn-uni-2",
    name: "Université Gaston Berger",
    type: "university",
    country_id: "SN",
    description: "Public University - Applied Sciences",
    students_count: 12000,
    email: "info@ugb.edu.sn",
    is_active: true,
  },
  {
    id: "sn-uni-3",
    name: "École Supérieure Polytechnique (ESP)",
    type: "university",
    country_id: "SN",
    description: "Engineering School - Computer Engineering, Data Science",
    students_count: 3500,
    email: "esp@ucad.edu.sn",
    is_active: true,
  },

  // Senegal Other Partners
  {
    id: "sn-hub-1",
    name: "CTIC Dakar",
    type: "innovation_hub",
    country_id: "SN",
    description: "Tech training, workspace",
    is_active: true,
  },
  {
    id: "sn-hub-2",
    name: "Jokkolabs",
    type: "innovation_hub",
    country_id: "SN",
    description: "Pan-African Innovation Hub - Coworking, training",
    is_active: true,
  },
  {
    id: "sn-corp-1",
    name: "Orange Digital Center Senegal",
    type: "private_sector",
    country_id: "SN",
    description: "Digital skills training, startup acceleration",
    is_active: true,
  },

  // Ethiopia Universities (6)
  {
    id: "et-uni-1",
    name: "Addis Ababa University",
    type: "university",
    country_id: "ET",
    description: "Public University - Natural & Computational Sciences",
    students_count: 48000,
    email: "info@aau.edu.et",
    is_active: true,
  },
  {
    id: "et-uni-2",
    name: "Bahir Dar University",
    type: "university",
    country_id: "ET",
    description: "Public University - Computing, Technology",
    students_count: 35000,
    email: "info@bdu.edu.et",
    is_active: true,
  },
  {
    id: "et-uni-3",
    name: "Hawassa University",
    type: "university",
    country_id: "ET",
    description: "Public University - Natural & Computational Sciences",
    students_count: 32000,
    email: "info@hu.edu.et",
    is_active: true,
  },
  {
    id: "et-uni-4",
    name: "Jimma University",
    type: "university",
    country_id: "ET",
    description: "Public University - Computing & Informatics",
    students_count: 38000,
    email: "info@ju.edu.et",
    is_active: true,
  },

  // Ethiopia Other Partners
  {
    id: "et-gov-1",
    name: "Ministry of Innovation and Technology",
    type: "government",
    country_id: "ET",
    description: "ICT policy, innovation ecosystem",
    is_active: true,
  },
  {
    id: "et-hub-1",
    name: "iceaddis",
    type: "innovation_hub",
    country_id: "ET",
    description: "Startup incubation, tech training",
    is_active: true,
  },
  {
    id: "et-int-1",
    name: "African Union Commission",
    type: "ngo",
    country_id: "ET",
    description: "Policy alignment, continental coordination",
    is_active: true,
  },
];

export function getPartnerTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    client: "Primary Client",
    university: "University",
    government: "Government",
    ngo: "NGO/Civil Society",
    innovation_hub: "Innovation Hub",
    private_sector: "Private Sector",
  };
  return labels[type] || type;
}

export function getPartnerTypeColor(type: string): string {
  const colors: Record<string, string> = {
    client: "bg-purple-100 text-purple-800",
    university: "bg-blue-100 text-blue-800",
    government: "bg-yellow-100 text-yellow-800",
    ngo: "bg-green-100 text-green-800",
    innovation_hub: "bg-orange-100 text-orange-800",
    private_sector: "bg-cyan-100 text-cyan-800",
  };
  return colors[type] || "bg-gray-100 text-gray-800";
}
