import type { Youth } from "./types";

// Generate realistic mock youth data
const kenyaFirstNames = ["James", "Mary", "John", "Grace", "Peter", "Faith", "David", "Joy", "Samuel", "Hope", "Daniel", "Peace", "Michael", "Mercy", "Joseph", "Ruth", "Stephen", "Esther", "Andrew", "Sarah"];
const kenyaLastNames = ["Kamau", "Wanjiku", "Ochieng", "Mwangi", "Njoroge", "Kimani", "Otieno", "Kipchoge", "Mutua", "Maina"];

const senegalFirstNames = ["Moussa", "Fatou", "Ousmane", "Aminata", "Ibrahima", "Mariama", "Mamadou", "Aissatou", "Cheikh", "Coumba", "Abdoulaye", "Khady", "Modou", "Sokhna", "Lamine", "Ndeye"];
const senegalLastNames = ["Diallo", "Ndiaye", "Sow", "Ba", "Diop", "Fall", "Gueye", "Diouf", "Mbaye", "Sarr"];

const ethiopiaFirstNames = ["Abebe", "Tigist", "Dawit", "Meron", "Yohannes", "Selamawit", "Tewodros", "Hanna", "Bereket", "Rahel", "Solomon", "Bethlehem", "Kidus", "Meseret", "Henok", "Sara"];
const ethiopiaLastNames = ["Tadesse", "Haile", "Bekele", "Assefa", "Girma", "Mekonnen", "Abebe", "Tesfaye", "Worku", "Desta"];

const educationLevels = ["Secondary School Complete", "University Student", "University Graduate", "Diploma/Certificate"];
const employmentStatuses = ["Unemployed", "Student", "Employed Part-time", "Self-employed"];
const ageGroups = ["15-19", "20-24", "25-29", "30-35"] as const;

function randomItem<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateYouth(
  country: "KE" | "SN" | "ET",
  index: number
): Youth {
  const firstNames = country === "KE" ? kenyaFirstNames : country === "SN" ? senegalFirstNames : ethiopiaFirstNames;
  const lastNames = country === "KE" ? kenyaLastNames : country === "SN" ? senegalLastNames : ethiopiaLastNames;

  const gender = Math.random() < 0.48 ? "female" : "male";
  const ageGroup = randomItem(ageGroups);
  const status = Math.random() < 0.85 ? "completed" : Math.random() < 0.5 ? "in_progress" : Math.random() < 0.5 ? "enrolled" : "dropped";

  return {
    id: `${country}-Y-${String(index).padStart(5, "0")}`,
    first_name: randomItem(firstNames),
    last_name: randomItem(lastNames),
    gender,
    age_group: ageGroup,
    age: ageGroup === "15-19" ? 17 : ageGroup === "20-24" ? 22 : ageGroup === "25-29" ? 27 : 32,
    email: `youth${index}@example.com`,
    country_id: country,
    education_level: randomItem(educationLevels),
    employment_status_pre: randomItem(employmentStatuses),
    enrollment_date: "2024-03-01",
    completion_date: status === "completed" ? "2024-10-15" : undefined,
    status,
    certificate_issued: status === "completed",
  };
}

// Generate youth for each country
export const mockYouthData: Youth[] = [
  // Kenya: 3,375 youth (we'll generate a representative sample)
  ...Array.from({ length: 100 }, (_, i) => generateYouth("KE", i + 1)),
  // Senegal: 2,240 youth
  ...Array.from({ length: 67 }, (_, i) => generateYouth("SN", i + 1)),
  // Ethiopia: 4,000 youth
  ...Array.from({ length: 120 }, (_, i) => generateYouth("ET", i + 1)),
];

// Get country name for display
export function getCountryName(code: string): string {
  const countries: Record<string, string> = {
    KE: "Kenya",
    SN: "Senegal",
    ET: "Ethiopia",
  };
  return countries[code] || code;
}

// Get status badge color
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    completed: "bg-green-100 text-green-800",
    in_progress: "bg-blue-100 text-blue-800",
    enrolled: "bg-yellow-100 text-yellow-800",
    dropped: "bg-red-100 text-red-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}
