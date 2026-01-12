import { useEffect, useState } from "react";

type ProfileType = {
  full_name: string;
  major: string;
  address: string;
  about: string;
  skills: string;
  experience: string;
  image: string;
  active_connections: number;
  remain_msg: number;
  total_msg: number;
  reviews: number;
};

export default function Profile() {
  const [activeTab, setActiveTab] = useState<
    "about" | "experience" | "skills"
  >("about");

  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [email, setEmail] = useState("");
  const [joinedDate, setJoinedDate] = useState("");
  const [error, setError] = useState(""); 

   useEffect(() => {
    const fetchData = async () => {
      try {
          const token = localStorage.getItem("token");
          console.log(token);
          if (token) {
            const response = await fetch("http://localhost:8000/profile", {
              method: "GET",
              headers: {
                "Authorization": `Bearer ${token}`,  // Add token in the Authorization header
              },
            });
          console.log(response)
          if (!response.ok) {
            throw new Error("Failed to fetch profile data.");
          }
          const data = await response.json();
          setProfile(data);
          setEmail(data.email); // Assuming the email is returned in the profile
          setJoinedDate(new Date(data.created_at).toLocaleDateString()); // Assuming created_at is in the profile data
        }
     } catch (error) {
        console.error("Error fetching profile:", error);
        setError("Failed to fetch profile.");
      } 
    };
    fetchData();
  }, []);

  if (!profile) return <div className="p-6">Loading profile...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">

      {/* ================= HEADER ================= */}
      <div className="flex items-center gap-6 bg-white p-6 rounded-xl shadow">
        <img
          src={profile.image || "/avatar-placeholder.jpg"}
          className="w-24 h-24 rounded-full object-cover border"
        />

        <div className="flex-1">
          <h1 className="text-2xl font-bold">{profile.full_name}</h1>
          <p className="text-gray-500">{profile.major}</p>

          <div className="flex gap-4 mt-3 text-sm text-gray-600">
            <span>📍 {profile.address}</span>
            <span>📧 {email}</span>
            <span>🗓 Joined {joinedDate}</span>
          </div>

          <div className="flex gap-3 mt-4">
            <a
              href="/profile/edit"
              className="px-4 py-2 rounded-md bg-teal-500 text-white text-sm font-medium hover:bg-teal-600"
            >
              Edit Profile
            </a>

            <button
              className="px-4 py-2 rounded-md border text-sm"
              onClick={() =>
                navigator.share?.({ url: window.location.href })
              }
            >
              Share Profile
            </button>
          </div>
        </div>
      </div>

      {/* ================= INFO CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <InfoCard
          icon="👤"
          label="Active Connections"
          value={profile.active_connections}
        />
        <InfoCard
          icon="💬"
          label="Remaining Today"
          value={`${profile.remain_msg}/${profile.total_msg}`}
        />
        <InfoCard
          icon="🌳"
          label="Profile Views"
          value={profile.reviews}
        />
      </div>

      {/* ================= TABS ================= */}
      <div className="flex gap-2">
        <TabButton label="About" active={activeTab === "about"} onClick={() => setActiveTab("about")} />
        <TabButton label="Experience" active={activeTab === "experience"} onClick={() => setActiveTab("experience")} />
        <TabButton label="Skills" active={activeTab === "skills"} onClick={() => setActiveTab("skills")} />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="bg-white p-6 rounded-xl shadow">
        {activeTab === "about" && <p className="text-gray-600">{profile.about}</p>}
        {activeTab === "experience" && <p className="text-gray-600 whitespace-pre-line">{profile.experience}</p>}
        {activeTab === "skills" && (
          <div className="flex flex-wrap gap-2">
            {profile.skills.split(",").map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-sm"
              >
                {skill.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function InfoCard({ icon, label, value }: any) {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-3">
      <div className="text-2xl">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-lg font-semibold">{value}</p>
      </div>
    </div>
  );
}

function TabButton({ label, active, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-md text-sm font-medium ${
        active
          ? "bg-teal-500 text-white"
          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
    >
      {label}
    </button>
  );
}
