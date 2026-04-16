import type { ServiceAreaGroup } from "@/lib/types";

export const nearbyCities: ServiceAreaGroup[] = [
  {
    title: "Primary Coverage",
    areas: ["Forney", "Heartland", "Talty", "Crandall"],
  },
  {
    title: "Nearby Communities",
    areas: ["Sunnyvale", "Mesquite", "Kaufman", "Terrell"],
  },
  {
    title: "Additional Nearby Areas",
    areas: ["Heath", "Rockwall", "Combine", "Seagoville"],
  },
];

export const serviceAreaNotes = [
  "Focused coverage helps keep service dependable and response times realistic.",
  "Most work is scheduled within a 15-mile radius of Forney, Texas.",
  "The layout is ready for future route-based scheduling and territory rules.",
];
