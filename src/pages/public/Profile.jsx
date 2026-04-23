import React, { useState, useEffect } from "react";
import { auth, db } from "../../services/firebaseConfig";
import { doc, getDoc, setDoc, deleteDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { FaEdit, FaTrash, FaSave, FaTimes,} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaBackwardStep } from "react-icons/fa6";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    class: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);

        const userDocRef = doc(db, "users", currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setProfileData(userDoc.data());
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, profileData);
      setEditMode(false);
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const userDocRef = doc(db, "users", user.uid);
      await deleteDoc(userDocRef);
      setProfileData({
        firstName: "",
        lastName: "",
        age: "",
        class: "",
        address: "",
      });
      setEditMode(false);
    } catch (error) {
      console.error("Error deleting profile:", error);
    } finally {
      setLoading(false);
    }
  };
  const  HomePage = () => {
    navigate("/home");
  };

  return (
    <div className="bg-blue-100 min-h-screen p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <header className="bg-blue-300 text-white text-center py-6">
          <h1 className="text-4xl font-bold">🎨 Profilku</h1>
          <p className="text-lg">Mari perbarui informasi profilmu!</p>
        </header>

        <div className="p-6">
          {loading ? (
            <p className="text-center text-blue-600 font-semibold">
              Memuat data...
            </p>
          ) : (
            <div className="space-y-4">
              {editMode ? (
                <div className="space-y-4">
                  {["firstName", "lastName", "age", "class", "address"].map(
                    (field) => (
                      <div key={field}>
                        <label
                          className="block text-blue-600 font-semibold mb-2"
                          htmlFor={field}
                        >
                          {field === "firstName"
                            ? "Nama Depan"
                            : field === "lastName"
                            ? "Nama Belakang"
                            : field === "age"
                            ? "Umur"
                            : field === "class"
                            ? "Kelas"
                            : "Alamat"}
                        </label>
                        <input
                          id={field}
                          name={field}
                          type={
                            field === "age" ? "number" : "text"
                          }
                          value={profileData[field]}
                          onChange={handleChange}
                          className="border-2 border-blue-300 rounded-lg w-full p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                      </div>
                    )
                  )}
                  <div className="flex justify-between">
                    <button
                      onClick={handleSave}
                      className="flex items-center bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-400"
                    >
                      <FaSave className="mr-2" />
                      Simpan
                    </button>
                    <button
                      onClick={() => setEditMode(false)}
                      className="flex items-center bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-400"
                    >
                      <FaTimes className="mr-2" />
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-200 rounded-lg">
                    <p className="text-xl font-semibold text-blue-800">
                      Nama Depan: {profileData.firstName || "Belum diatur"}
                    </p>
                    <p className="text-xl font-semibold text-blue-800">
                      Nama Belakang: {profileData.lastName || "Belum diatur"}
                    </p>
                    <p className="text-xl font-semibold text-blue-800">
                      Umur: {profileData.age || "Belum diatur"}
                    </p>
                    <p className="text-xl font-semibold text-blue-800">
                      Kelas: {profileData.class || "Belum diatur"}
                    </p>
                    <p className="text-xl font-semibold text-blue-800">
                      Alamat: {profileData.address || "Belum diatur"}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <button
                      onClick={() => setEditMode(true)}
                      className="flex items-center bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-400"
                    >
                      <FaEdit className="mr-2" />
                      Edit
                    </button>
                    <button
                      onClick={handleDelete}
                      className="flex items-center bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-400"
                    >
                      <FaTrash className="mr-2" />
                      Hapus
                    </button>
                    <button
                      onClick={HomePage}
                      className="flex items-center bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-white-400"
                    >
                      <FaBackwardStep className="mr-2" />
                      Kembali
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
