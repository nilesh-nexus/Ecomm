const AddressForm = ({ address, handleChange, handleUpdate, onCancel, mode }) => {
    return (
        <div>
            <form className="space-y-4">
                <div>
                    <label className="block">Address Line 1</label>
                    <input
                        type="text"
                        name="address_line_1"
                        value={address.address_line_1 || ""}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    />
                </div>
                <div>
                    <label className="block">Address Line 2</label>
                    <input
                        type="text"
                        name="address_line_2"
                        value={address.address_line_2 || ""}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    />
                </div>
                <div>
                    <label className="block">City</label>
                    <input
                        type="text"
                        name="city"
                        value={address.city || ""}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    />
                </div>
                <div>
                    <label className="block">State</label>
                    <input
                        type="text"
                        name="state"
                        value={address.state || ""}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    />
                </div>
                <div>
                    <label className="block">Postal Code</label>
                    <input
                        type="text"
                        name="postal_code"
                        value={address.postal_code || ""}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    />
                </div>
                <div>
                    <label className="block">Country</label>
                    <input
                        type="text"
                        name="country"
                        value={address.country || ""}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    />
                </div>

                <div className="flex space-x-4 mt-4">
                    <button
                        type="button"
                        onClick={handleUpdate}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        {mode === "update" ? "Update Address" : "Add Address"}
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};
export default AddressForm;