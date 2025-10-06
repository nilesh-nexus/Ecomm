import axios from "axios";
import { useEffect, useState } from "react";
import ChangeAddress from "@/components/ChangeAddress";

const Address = () => {
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState<
    Array<{
      id: number;
      address_line_1: string;
      address_line_2: string;
      city: string;
      state: string;
      postal_code: string;
      country: string;
    }>
  >([]);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [mode, setMode] = useState<"add" | "update" | null>(null);

  const fetchAddresses = async () => {
    try {
      const result = await axios.get("http://localhost:5000/address", {
        withCredentials: true,
      });
      setAddresses(result.data.result);
    } catch (error) {
      console.error("Error fetching addresses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this address?")) {
      try {
        await axios.delete(`http://localhost:5000/deleteAddressById/${id}`, {
          withCredentials: true,
        });
        fetchAddresses(); // Refresh list
      } catch (error) {
        console.error("Error deleting address:", error);
      }
    }
  };

  if (loading) return <h2 className="text-center text-lg font-semibold">Loading...</h2>;

  if (mode) {
    return (
      <ChangeAddress
        addId={editingId}
        mode={mode}
        onCancel={() => {
          setEditingId(null);
          setMode(null);
        }}
        onUpdate={() => {
          setEditingId(null);
          setMode(null);
          fetchAddresses();
        }}
      />
    );
  }

  return (
    <div>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => {
            setMode("add");
            setEditingId(null);
          }}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        >
          Add Address
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="bg-white shadow-md rounded-xl p-6 border hover:shadow-xl transition duration-300"
          >
            <h3 className="text-lg font-semibold text-blue-600 mb-2">Address</h3>
            <p className="text-gray-700">
              {addr.address_line_1}, {addr.address_line_2}
            </p>
            <p className="text-gray-700">
              {addr.city}, {addr.state}
            </p>
            <p className="text-gray-700">{addr.postal_code}</p>
            <p className="text-gray-700 font-medium">{addr.country}</p>

            <div className="mt-4 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setEditingId(addr.id);
                  setMode("update");
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(addr.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Address;
