// src/components/Profile.tsx
import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "react-query";
import { fetchProfileById, type UserProfile } from "../api/profileApi";

/* ---------- UI helpers ---------- */
const Section: React.FC<{
  title?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ title, className = "", children }) => (
  <section
    className={`bg-white rounded-xl shadow-md border border-slate-100 ${className}`}
  >
    {title ? (
      <header className="px-6 pt-5 pb-3">
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      </header>
    ) : null}
    <div className={title ? "px-6 pb-6" : "p-6"}>{children}</div>
  </section>
);

const Field: React.FC<{ label: string; children?: React.ReactNode }> = ({
  label,
  children,
}) => (
  <div className="py-2 flex items-start justify-between gap-6">
    <span className="text-slate-900 font-semibold">{label}</span>
    <span className="text-slate-900 text-right">
      {children ?? <span className="text-slate-400">—</span>}
    </span>
  </div>
);

/* ---------- value helpers ---------- */
function yesNo(v?: boolean | null): string {
  return v === true ? "Yes" : v === false ? "No" : "—";
}
function show(v: unknown): string {
  if (v === null || v === undefined) return "—";
  const s = typeof v === "number" ? String(v) : String(v).trim();
  return s === "" ? "—" : s;
}

/* ---------- component ---------- */
export default function Profile() {
  const { id } = useParams<{ id: string }>();
  const profileId = id ?? "1";

  const { data, error, isLoading } = useQuery<UserProfile>(
    ["profile", profileId],
    () => fetchProfileById(profileId)
  );

  if (isLoading) return <p className="p-6 text-slate-600">Loading…</p>;
  if (error || !data)
    return <p className="p-6 text-red-600">Error: Failed to fetch</p>;

  return (
    <div id="home" className="min-h-screen bg-white">
      {/* width fits 3 x 340px cards + two 32px gaps = 1084px */}
      <main className="max-w-[1084px] mx-auto px-4 sm:px-6 mt-12 pb-16 space-y-10">
        {/* 3-card row (smaller boxes) */}
        <div className="flex flex-col md:flex-row md:justify-start gap-8">
          <Section
            title="Personal Information"
            className="w-full md:w-[340px] min-h-[240px]"
          >
            <Field label="Name">{show(data.name)}</Field>
            <Field label="Location">{show(data.location)}</Field>
            <Field label="Nationality">{show(data.nationality)}</Field>
            <Field label="Date of Birth">{show(data.dateOfBirth)}</Field>
            <Field label="Email">{show(data.email)}</Field>
            <Field label="Phone">{show(data.phone)}</Field>
            <Field label="Address">{show(data.address)}</Field>
          </Section>

          <Section
            title="Social Links"
            className="w-full md:w-[340px] min-h-[240px]"
          >
            <Field label="Github">
              {data.github ? (
                <a
                  className="text-indigo-600 hover:text-indigo-700 break-all"
                  href={data.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  {data.github}
                </a>
              ) : (
                "—"
              )}
            </Field>
            <Field label="Twitter">
              {data.twitter ? (
                <a
                  className="text-indigo-600 hover:text-indigo-700 break-all"
                  href={data.twitter}
                  target="_blank"
                  rel="noreferrer"
                >
                  {data.twitter}
                </a>
              ) : (
                "—"
              )}
            </Field>
            <Field label="LinkedIn">
              {data.linkedin ? (
                <a
                  className="text-indigo-600 hover:text-indigo-700 break-all"
                  href={data.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  {data.linkedin}
                </a>
              ) : (
                "—"
              )}
            </Field>
          </Section>

          <Section
            title="Employment Details"
            className="w-full md:w-[340px] min-h-[240px]"
          >
            <Field label="Availability">{show(data.availability)}</Field>
            <Field label="Expected Salary">{show(data.expectedSalary)}</Field>
            <Field label="Notice Period">{show(data.noticePeriod)}</Field>
            <Field label="Immigration Status">
              {show(data.immigrationStatus)}
            </Field>
            <Field label="Referees">{show(data.referees)}</Field>
            <Field label="Willing to Relocate">
              {yesNo(data.willingToRelocate)}
            </Field>
          </Section>
        </div>

        {/* 2-card row (smaller boxes) */}
        <div className="flex flex-col md:flex-row md:justify-start gap-8">
          <Section title="Skills and Languages" className="w-full md:w-[340px]">
            <Field label="Languages">{show(data.languages)}</Field>
            <Field label="Skills">{show(data.skills)}</Field>
          </Section>

          <Section title="Personal" className="w-full md:w-[340px]">
            <Field label="Date of Birth">{show(data.dateOfBirth)}</Field>
            <Field label="Own a Car">{yesNo(data.ownCar)}</Field>
            <Field label="Driving License">
              {yesNo(data.haveDrivingLicense)}
            </Field>
          </Section>
        </div>

        {/* Biography width = 340*2 + 32 gap = 712 */}
        <Section title="Biography" className="w-full md:w-[712px]">
          <p className="text-slate-800 leading-relaxed">{show(data.bio)}</p>
        </Section>
      </main>
    </div>
  );
}
