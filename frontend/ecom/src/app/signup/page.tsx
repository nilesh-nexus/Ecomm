'use client';
import axios from "axios";
import Link from "next/link"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SiGnuprivacyguard } from "react-icons/si"

const SignUp = () =>{
    const router = useRouter();
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
    });
    const handleChange = (e: event) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleRegister = async (e: event) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/register", formData);
            console.log("User registered successfully:", response.data);
            router.push('/login');
        } catch (error: event) {
            console.error("Registration failed:", error.response?.data || error.message);
        }
    };

    return(
        <div className="flex justify-center flex-col px-6 py-12">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex items-center justify-center gap-3 mt-10">
                    <SiGnuprivacyguard size={32} className="text-teal-700 " />
                    <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-gray-900">
                        Start Your Journey with Us!
                    </h1>
                </div>
            </div>
            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
                <form onSubmit={handleRegister} className="space-y-5">
                    <div className="">
                        <label htmlFor="block text-sm/6 font-medium text-gray-900">FirstName</label>
                        <div className="mt-2">
                            <input type="text" 
                                id="firstName" 
                                name="firstName" 
                                value={formData.firstName}
                                onChange={handleChange}
                                className="block w-full outline-1 rounded-md bg-white px-3 py-1.5 text-base text-gray-900 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-700"/>
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="">LastName</label>
                        <div className="mt-2">
                            <input type="text" 
                            id="lastName" 
                            name="lastName" 
                            value={formData.lastName}
                            onChange={handleChange}
                            className="block w-full bg-white px-3 py-1.5 outline-1 rounded-md -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-700"/>
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="">Email</label>
                        <div className="mt-2">
                            <input type="email" 
                            id="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="block w-full bg-white px-3 py-1.5 outline-1 rounded-md -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-700"/>
                        </div>
                    </div>
                    <div className="">
                        <label htmlFor="">Password</label>
                        <div className="mt-2">
                            <input type="password" 
                            id="password" 
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="block w-full bg-white px-3 py-1.5 outline-1 rounded-md -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-700"/>
                        </div>
                    </div>
                    <div className="">
                        <button className="flex w-full justify-center rounded-md bg-teal-900 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            Sign Up
                        </button>
                    </div>
                </form>
            </div>
            <div className="mt-5 text-center text-sm/6 text-gray-500">
                <label htmlFor="">Already have account ?</label>
                <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500"> Login</Link>
            </div>
        </div>
    )
}
export default SignUp