import axios from "axios";
import { useState, useEffect } from "react";
import AddressForm from "@/components/AddressForm";

const ChangeAddress = ({ addId, onCancel, onUpdate, mode }) => {
  const [address, setAddress] = useState({
    address_line_1: "",
    address_line_2: "",
    city: "",
    state: "",
    postal_code: "",
    country: ""
  });

  const [loading, setLoading] = useState(mode === "update");

  useEffect(() => {
    if (mode === "update" && addId) {
      const getAddressById = async () => {
        try {
          const result = await axios.get(`http://localhost:5000/getAddressByAddId/${addId}`, {
            withCredentials: true,
          });
          setAddress(result.data.result);
        } catch (error) {
          console.log(`ERROR IN FETCH ADDRESS BY ID: ${error}`);
        } finally {
          setLoading(false);
        }
      };
      getAddressById();
    }
  }, [addId, mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  console.log(`ADDRESS : ${address}`);
  const handleSubmit = async () => {
    try {
      if (mode === "update") {
        await axios.patch(`http://localhost:5000/updateAddress/${addId}`, address, {
          withCredentials: true,
        });
      } else {
        await axios.post(`http://localhost:5000/addAddress`, address, {
          withCredentials: true,
        });
      }
      onUpdate();
    } catch (error) {
      console.error("Error saving address:", error);
    }
  };

  if (loading) return <h2>Loading.....!</h2>;

  return (
    <div className="p-4 border rounded-md shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">
        {mode === "update" ? "Edit Address" : "Add New Address"}
      </h2>
      <AddressForm
        address={address}
        handleChange={handleChange}
        handleUpdate={handleSubmit}
        onCancel={onCancel}
        mode={mode}
      />
    </div>
  );
};

export default ChangeAddress;
