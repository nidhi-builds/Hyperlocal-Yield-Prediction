export const DISTRICTS = {
  Punjab: [
    "Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib",
    "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar",
    "Kapurthala", "Ludhiana", "Mansa", "Moga", "Pathankot",
    "Patiala", "Rupnagar", "S.A.S Nagar (Sahibzada Ajit Singh Nagar)",
    "Sangrur", "Shahid Bhagat Singh Nagar", "Sri Muktsar Sahib", "Tarn Taran"
  ],
  Haryana: [
    "Ambala", "Bhiwani", "Charki Dadri", "Faridabad", "Fatehabad",
    "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal",
    "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal",
    "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa",
    "Sonipat", "Yamunanagar"
  ],
  "Himachal Pradesh": [
    "Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur",
    "Kullu", "Lahul And Spiti", "Mandi", "Shimla", "Sirmaur",
    "Solan", "Una"
  ]
} as const;

export type State = keyof typeof DISTRICTS;
export type District = typeof DISTRICTS[State][number];

export const STATES = Object.keys(DISTRICTS) as State[];
