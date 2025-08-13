import React, { useEffect, useState } from "react";

interface Profile {
  name: string;
  location: string;
  nationality: string;
  availability: string;
  dataOfBirth: string;
  email: string;
  phone: string;
  address: string;
  github: string;
  twitter: string;
  linkedin: string;
  expectedSalary: string;
  ownACar: boolean;
  haveDrivingLicense: boolean;
  noticePeriod: string;
  immigrationStatus: string;
  referees: string;
  willingToRelocate: boolean;
  languages: string;
  skills: string;
}

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/profile/1")
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.error("Failed to fetch profile:", err));
  }, []);

  if (!profile) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-xl w-full">
        {/* Profile image */}
        <img
          src="/your-profile.jpg" // Replace with your actual image path
          alt="Profile"
          className="w-32 h-32 rounded-full mx-auto mb-4"
        />

        {/* Name and location */}
        <h1 className="text-3xl font-bold">{profile.name}</h1>
        <p className="text-gray-600">{profile.location}</p>

        {/* Divider */}
        <div className="border-t my-4 border-gray-300" />

        {/* Optional short intro */}
        <p className="text-sm text-gray-700 mb-6">
          Open to new opportunities in software development.
        </p>

        {/* Details */}
        <div className="text-left text-sm space-y-2">
          <p>
            <strong>Email:</strong> {profile.email}
          </p>
          <p>
            <strong>Phone:</strong> {profile.phone}
          </p>
          <p>
            <strong>Address:</strong> {profile.address}
          </p>
          <p>
            <strong>GitHub:</strong>{" "}
            <a href={profile.github} className="text-blue-500">
              {profile.github}
            </a>
          </p>
          <p>
            <strong>Twitter:</strong> {profile.twitter}
          </p>
          <p>
            <strong>LinkedIn:</strong>{" "}
            <a href={profile.linkedin} className="text-blue-500">
              {profile.linkedin}
              <hr className="my-4 border-gray-300" />
            </a>
          </p>
          <p>
            <strong>Nationality:</strong> {profile.nationality}
          </p>
          <p>
            <strong>Date of Birth:</strong> {profile.dataOfBirth}
          </p>
          <p>
            <strong>Availability:</strong> {profile.availability}
          </p>
          <p>
            <strong>Expected Salary:</strong> {profile.expectedSalary}
          </p>
          <p>
            <strong>Own a Car:</strong> {profile.ownACar ? "Yes" : "No"}
          </p>
          <p>
            <strong>Have Driver's License:</strong>{" "}
            {profile.haveDrivingLicense ? "Yes" : "No"}
          </p>
          <p>
            <strong>Notice Period:</strong> {profile.noticePeriod}
          </p>
          <p>
            <strong>Immigration Status:</strong> {profile.immigrationStatus}
          </p>
          <p>
            <strong>Referees:</strong> {profile.referees}
          </p>
          <p>
            <strong>Willing to Relocate:</strong>{" "}
            {profile.willingToRelocate ? "Yes" : "No"}
          </p>
          <p>
            <strong>Languages:</strong> {profile.languages}
          </p>
          <p>
            <strong>Skills:</strong> {profile.skills}
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-sm text-gray-500 mt-10">
        © 2025 Abdifetah Ali. All rights reserved. Long live Palestine.
      </footer>
    </div>
  );
};

export default Profile;
