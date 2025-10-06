import { useState } from "react";
import axios from "axios";

const Profile = ({ profile }) => {
  const nameParts = profile?.name ? profile.name.split(" ") : [];
  const [firstName, setFirstName] = useState(nameParts[0] || "");
  const [lastName, setLastName] = useState(nameParts[1] || "");
  const [phone, setPhone] = useState(profile.phone || "");
  const [readOnly, setReadOnly] = useState(true);
  const [disabled, setDisabled] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEditProfile = (e) => {
    e.preventDefault();
    if (isEditing) {
        handleUpdateProfile();
    } else {
        setDisabled(false);
        setReadOnly(false);
        setIsEditing(true);
    }
  };

  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
        const updatedProfile = {
            firstName: firstName,
            lastName: lastName,
            phone: phone            
        };
        console.log(`UPDATE PROFILE : ${JSON.stringify(updatedProfile)}`);
        await axios.patch("http://localhost:5000/profileUpdate", updatedProfile,{
                    withCredentials: true
                }
        );
        alert("Profile updated successfully!");

        setDisabled(true);
        setReadOnly(true);
        setIsEditing(false);
    } catch (error) {
        console.error(error);
        alert("Failed to update profile.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <form className="space-y-4">
      <div>
        <label className="block mb-1">First Name</label>
        <input
            type="text"
            value={firstName}
            readOnly={readOnly}
            disabled={disabled}
            onChange={(e) => setFirstName(e.target.value)}
            className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <label className="block mb-1">Last Name</label>
        <input
            type="text"
            value={lastName}
            readOnly={readOnly}
            disabled={disabled}
            onChange={(e) => setLastName(e.target.value)}
            className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <label className="block mb-1">Email</label>
        <input
            type="email"
            value={profile.email}
            readOnly
            disabled
            className="border p-2 rounded w-full"
        />
      </div>

        <div>
        <label className="block mb-1">Phone</label>
        <input
            type="text"
            value={phone || ""}
            placeholder={phone ? "" : "9876543210"}
            readOnly={readOnly}
            disabled={disabled}
            onChange={(e) => setPhone(e.target.value)}
            className="border p-2 rounded w-full"
        />
        </div>

      <div className="flex gap-4">
        <button
            onClick={handleEditProfile}
            className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
            disabled={loading}
        >
            {loading ? "Saving..." : isEditing ? "Update Profile" : "Edit Profile"}
        </button>
        <button
            type="button"
            className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
        >
            Deactivate Account
        </button>
      </div>
    </form>
  );
};

export default Profile;
