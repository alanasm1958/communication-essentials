import type { Trainer } from "./types";

const kenyaTrainerNames = [
  { first: "Dr. James", last: "Kamau" },
  { first: "Prof. Grace", last: "Wanjiku" },
  { first: "John", last: "Ochieng" },
  { first: "Mary", last: "Mwangi" },
  { first: "Peter", last: "Njoroge" },
  { first: "Faith", last: "Kimani" },
  { first: "Dr. David", last: "Otieno" },
  { first: "Joy", last: "Kipchoge" },
];

const senegalTrainerNames = [
  { first: "Prof. Moussa", last: "Diallo" },
  { first: "Dr. Fatou", last: "Ndiaye" },
  { first: "Ousmane", last: "Sow" },
  { first: "Aminata", last: "Ba" },
  { first: "Ibrahima", last: "Diop" },
  { first: "Mariama", last: "Fall" },
];

const ethiopiaTrainerNames = [
  { first: "Prof. Abebe", last: "Tadesse" },
  { first: "Dr. Tigist", last: "Haile" },
  { first: "Dawit", last: "Bekele" },
  { first: "Meron", last: "Assefa" },
  { first: "Yohannes", last: "Girma" },
  { first: "Selamawit", last: "Mekonnen" },
  { first: "Tewodros", last: "Abebe" },
  { first: "Hanna", last: "Tesfaye" },
];

const educationLevels = ["Bachelor's", "Master's", "PhD"];
const professionalBackgrounds = ["University Lecturer", "Tech Industry Professional", "NGO Staff", "Government ICT Officer", "Innovation Hub Manager"];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateTrainer(
  country: "KE" | "SN" | "ET",
  index: number,
  nameData: { first: string; last: string }
): Trainer {
  const gender = index % 2 === 0 ? "female" : "male";

  return {
    id: `${country}-T-${String(index).padStart(3, "0")}`,
    first_name: nameData.first,
    last_name: nameData.last,
    gender,
    email: `${nameData.first.toLowerCase().replace(/[^a-z]/g, "")}.${nameData.last.toLowerCase()}@trainer.ce.org`,
    phone: country === "KE" ? `+254 7${Math.floor(Math.random() * 100000000).toString().padStart(8, "0")}` :
           country === "SN" ? `+221 7${Math.floor(Math.random() * 10000000).toString().padStart(7, "0")}` :
           `+251 9${Math.floor(Math.random() * 100000000).toString().padStart(8, "0")}`,
    country_id: country,
    education_level: randomItem(educationLevels),
    professional_background: randomItem(professionalBackgrounds),
    languages: country === "KE" ? ["English", "Swahili"] :
               country === "SN" ? ["French", "Wolof", "English"] :
               ["Amharic", "English"],
    tot_completion_date: country === "KE" ? "2024-03-15" :
                         country === "SN" ? "2024-04-20" :
                         "2024-05-25",
    certification_number: `${country}-TOT-2024-${String(index).padStart(3, "0")}`,
    status: "active",
    bio: `Experienced trainer specializing in AI and digital skills education.`,
  };
}

// Generate trainers for each country
const kenyaTrainers = kenyaTrainerNames.map((name, i) => generateTrainer("KE", i + 1, name));
const senegalTrainers = senegalTrainerNames.map((name, i) => generateTrainer("SN", i + 1, name));
const ethiopiaTrainers = ethiopiaTrainerNames.map((name, i) => generateTrainer("ET", i + 1, name));

export const mockTrainersData: Trainer[] = [
  ...kenyaTrainers,
  ...senegalTrainers,
  ...ethiopiaTrainers,
];

// Get trainer stats
export const trainerStats = {
  KE: { total: 45, active: 45, femalePercentage: 49, avgYouthPerTrainer: 75 },
  SN: { total: 32, active: 32, femalePercentage: 56, avgYouthPerTrainer: 70 },
  ET: { total: 50, active: 50, femalePercentage: 50, avgYouthPerTrainer: 80 },
};
