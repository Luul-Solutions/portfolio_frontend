// portfolio_frontend/src/api/profileApi.ts

export interface UserProfile {
  id: number;
  name: string | null;
  bio: string | null;
  location: string | null;
  nationality: string | null;
  dateOfBirth: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  github: string | null;
  twitter: string | null;
  linkedin: string | null;
  expectedSalary: string | null;
  availability: string | null;
  ownCar: boolean | null;
  haveDrivingLicense: boolean | null;
  noticePeriod: string | null;
  immigrationStatus: string | null;
  referees: string | null;
  willingToRelocate: boolean | null;
  languages: string | null;
  skills: string | null;
}

/**
 * No .env needed:
 * - First, try a window global __API_URL__ if you ever set it in index.html
 * - Then, try Vite env (typed as any so TS won't complain)
 * - Finally, default to http://localhost:4000
 */
const API: string =
  (typeof window !== "undefined" && (window as any).__API_URL__) ||
  ((import.meta as any)?.env?.VITE_API_URL as string) ||
  "http://localhost:4000"; // note: lowercase "localhost"

/**
 * Fetch a single profile by id.
 * Your backend returns an array for GET /api/profile, so we find the item by id.
 */
export async function fetchProfileById(
  id: string | number
): Promise<UserProfile> {
  const res = await fetch(`${API}/api/profile`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const list: UserProfile[] = await res.json();
  const found = list.find((p) => String(p.id) === String(id)) ?? list[0];

  if (!found) throw new Error("Profile not found");
  return found;
}
