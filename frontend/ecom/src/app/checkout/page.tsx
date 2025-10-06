"use client";
import CartItemImage from "@/components/CartItemImage";
import { useCartStore } from "@/stores/useCartStores";
import axios from "axios";
import { useEffect, useState } from "react";
import { useRef } from "react";
import Payment from "@/components/Payment";

const Checkout = () => {
  const paymentRef = useRef<any>(null);
  const [shippingAddress,setShippingAddress] = useState({
    firstName:"",
    lastName:"",
    address_line_1:"",
    address_line_2:"",
    city:"",
    postal_code:"",
    state:"",
    country:"",
    phoneNo:"",
    email:""
  })
  const cart = useCartStore((state) => state.cart);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const totalItem = useCartStore((state) => state.totalItem);

  const [actualPrice, setActualPrice] = useState(0);

  useEffect(() => {
    const discount = 0;
    const shipping = 99;
    const finalPrice = totalPrice - discount + shipping;
    setActualPrice(finalPrice);
  }, [totalPrice]);

  const handleCheckout = async() => {
    console.log(JSON.stringify(shippingAddress));
    try{
      const result = await axios.post(`http://localhost:5000/submit-checkout`,{
        cart,
        shippingAddress
      },
      {withCredentials: true}
    );
      const payload = result.data;
      paymentRef.current?.openPayment(payload);

    }catch(error){
      console.error(`FRONTEND ERROR IN SUBMIT CHECKOUT: ${error}`);
    }
  }

  const handleChangeEvent = (event) => {
    const{name, value} = event.target;
    setShippingAddress((prevAddress) => ({
      ...prevAddress,
      [name]:value
    }))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6">
      <div className="col-span-12 md:col-span-8 bg-white shadow-md rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
          <form className="space-y-4" >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">FirstName</label>
                <input
                  type="text"
                  name="firstName"
                  value={shippingAddress.firstName}
                  onChange={handleChangeEvent}
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="Jack"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">LastName</label>
                <input
                  type="text"
                  name="lastName"
                  value={shippingAddress.lastName}
                  onChange={handleChangeEvent}
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="Ryan"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium">Address Line 1</label>
              <input
                type="text"
                name="address_line_1"
                value={shippingAddress.address_line_1}
                onChange={handleChangeEvent}
                className="w-full border rounded-lg p-2 mt-1"
                placeholder="123 Street, City"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Address Line 2</label>
              <input
                type="text"
                name="address_line_2"
                value={shippingAddress.address_line_2}
                onChange={handleChangeEvent}
                className="w-full border rounded-lg p-2 mt-1"
                placeholder="New York City"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">City</label>
                <input
                  type="text"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleChangeEvent}
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="City"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Postal Code</label>
                <input
                  type="text"
                  name="postal_code"
                  value={shippingAddress.postal_code}
                  onChange={handleChangeEvent}
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="123456"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">State</label>
                <input
                  type="text"
                  name="state"
                  value={shippingAddress.state}
                  onChange={handleChangeEvent}
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="State"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Country</label>
                <input
                  type="text"
                  name="country"
                  value={shippingAddress.country}
                  onChange={handleChangeEvent}
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="India"
                />
              </div>
            </div>
            <strong>Contact Details</strong>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Phone No.</label>
                <input
                  type="text"
                  name="phoneNo"
                  value={shippingAddress.phoneNo}
                  onChange={handleChangeEvent}
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="9876543210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email-Id</label>
                <input
                  type="text"
                  name="email"
                  value={shippingAddress.email}
                  onChange={handleChangeEvent}
                  className="w-full border rounded-lg p-2 mt-1"
                  placeholder="abc@abc.com"
                />
              </div>
            </div>
          </form>
        </div>

        
        <button 
          className="bg-teal-800 text-white w-full py-3 rounded-xl mt-6 hover:bg-green-700"
          onClick={handleCheckout}>
          Continue to Payment
        </button>
        <Payment ref={paymentRef} />
      </div>

      
      <div className="col-span-12 md:col-span-4 bg-white shadow-md rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Total Items</span>
            <span>{totalItem}</span>
          </div>
          <div className="flex justify-between">
            <span>Sub Total</span>
            <span>₹{totalPrice}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span>₹0</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping/Handling</span>
            <span>₹99</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
            <span>Grand Total</span>
            <span>₹{actualPrice}</span>
          </div>
        </div>

        
        <div className="mt-6 space-y-4 max-h-60 overflow-y-auto">
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-b pb-2 last:border-none"
            >
              <CartItemImage productImages={item.images || "/no_image.png"} />
              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p>Qty: {item.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
