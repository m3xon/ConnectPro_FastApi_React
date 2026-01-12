import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    about: "",
    skills: "",
    experience: "",
    major: "",
    address: "",
    image: "",
    joined_date: "",
    user_type: "",
    email: "",
    active_connections: 0,
    total_msg: 0,
    remain_msg: 0,
    reviews: 0,
  });
  const [preview, setPreview] = useState<string | null>(null);

  // Fetch profile data from the backend when the component mounts
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const response = await fetch("http://localhost:8000/profile", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch profile data.");
        }

        const data = await response.json();
        if (data) {
          setForm(data);
          setPreview(data.image);
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    const imageFormData = new FormData();
    imageFormData.append("file", file);

    try {
      // Upload the image to backend
      const imageUploadResponse = await fetch("http://localhost:8000/profile/upload-image/", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem('token')}`,
        },
        body: imageFormData,
      });

      if (!imageUploadResponse.ok) {
          throw new Error("Image upload failed");
      }

      const imageUploadData = await imageUploadResponse.json();
      if (imageUploadData.public_url) {
        // Update the form state and preview with the uploaded image URL
        setForm({ ...form, image: imageUploadData.public_url });
        setPreview(imageUploadData.public_url);
      } else {
        throw new Error("Failed to upload image.");
      }
    } catch (error: any) {
      alert(`Image upload failed: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Form validation
    if (!form.full_name.trim()) {
      alert("Full name is required");
      return;
    }

    if (form.about.length > 1000) {
      alert("About section is too long");
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
        alert("No token found. Please login again.");
        return;
    }

    try {
      // Send updated profile data to backend
      const response = await fetch("http://localhost:8000/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem('token')}`, // Send the token for authentication
        },
        body: JSON.stringify({
          full_name: form.full_name,
          about: form.about,
          skills: form.skills,
          experience: form.experience,
          major: form.major,
          address: form.address,
          image: form.image, // Send the image URL if it's updated
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      // Redirect to profile page after successful update
      navigate("/profile");
    } catch (error: any) {
      alert(`Profile update failed: ${error.message}`);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow p-6 space-y-6">
        <h1 className="text-2xl font-bold">Edit Profile</h1>

        {/* Avatar */}
        <div className="flex items-center gap-4">
          <img
            src={preview || "/avatar-placeholder.png"}
            className="w-24 h-24 rounded-full object-cover border"
            alt="Profile Avatar"
          />
          <label className="cursor-pointer text-sm text-teal-600 font-medium">
            {uploading ? "Uploading..." : "Change photo"}
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) =>
                e.target.files && handleImageUpload(e.target.files[0])
              }
            />
          </label>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full Name" name="full_name" value={form.full_name} onChange={handleChange} />
          <Input label="Major" name="major" value={form.major} onChange={handleChange} />
          <Input label="Address" name="address" value={form.address} onChange={handleChange} />

          <Textarea label="About" name="about" value={form.about} onChange={handleChange} />
          <Textarea label="Skills (comma separated)" name="skills" value={form.skills} onChange={handleChange} />
          <Textarea label="Experience" name="experience" value={form.experience} onChange={handleChange} />

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="px-4 py-2 rounded-md border"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-teal-500 text-white rounded-md font-medium hover:bg-teal-600"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ================= Reusable Inputs ================= */

function Input({ label, ...props }: any) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        {...props}
        className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-teal-500 outline-none"
      />
    </div>
  );
}

function Textarea({ label, ...props }: any) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <textarea
        {...props}
        rows={4}
        className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-teal-500 outline-none"
      />
    </div>
  );
}
