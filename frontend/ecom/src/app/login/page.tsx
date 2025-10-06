'use client';
import { useRouter,useSearchParams } from "next/navigation";
import Link from "next/link";
import { SiGnuprivacyguard } from "react-icons/si"
import axios from 'axios';
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useAuthStore } from "@/stores/useUserAuth";

const Login = () =>{
    var router = useRouter();
    const searchParams = useSearchParams();
    const redirect = searchParams.get('redirect');
    const allowedRoutes = ['/checkout', '/dashboard'];
    const redirectPath = allowedRoutes.includes(redirect) ? redirect : '/dashboard';
    const [error, setError] = useState("")

    const { setUser, clearUser } = useAuthStore();
    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e: event) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value,
        })
    }

    const handleLogin = async(e: event) =>{
        e.preventDefault();
        try {
            const result = await axios.post('http://localhost:5000/login',
                loginData,
                { withCredentials: true }
            );
            console.log(`LOGIN DATA : ${JSON.stringify(result.data)}`)
            if(result.data.success){
                setUser(result.data.user);
                router.push(`${redirectPath}`);
            }else{
                setError(result.data);
            }
        } catch (error: event ) {
            console.error("Registration failed:", error.response?.data || error.message);
        }
    }   
    return (
        <div className="flex flex-col justify-center px-6 py-12">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <div className="flex items-center justify-center gap-3 mt-10">
                    <SiGnuprivacyguard size={32} className="text-teal-700 " />
                    <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-gray-900">
                        Sign in to your account
                    </h1>
                </div>
            </div>
            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label htmlFor="" className="block text-sm/6 font-medium text-gray-900">Email Address</label>
                        <div className="mt-2">
                            <input type="email" 
                            name="email" 
                            id="email" 
                            autoComplete="email" 
                            required 
                            onChange={handleChange}
                            value={loginData.email}
                            className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-700 sm:text-sm/6"/>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                            <label htmlFor="password" className="block text-sm/6 font-medium text-gray-900">Password</label>
                            <div className="text-sm">
                                <Link href="/forgotPassword" className="font-semibold text-indigo-600 hover:text-indigo-500">Forgot password ?</Link>
                            </div>
                        </div>
                        <div className="mt-2">
                            <input type="password" 
                            name="password" 
                            id="password" 
                            autoComplete="password" 
                            required 
                            onChange={handleChange}
                            value={loginData.password}
                            className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-teal-700 sm:text-sm/6"/>
                        </div>
                    </div>
                    {error && <p className="text-red-600 text-sm">{error.message}</p>}
                    <div className="">
                        <button className="flex w-full justify-center rounded-md bg-teal-900 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
                            Sign In
                        </button>
                    </div>
                </form>
            </div>
            <div className="mt-10 text-center text-sm/6 text-gray-500">
                <label htmlFor="">Not a member ?</label>
                <Link href="/signup" className="font-semibold text-indigo-600 hover:text-indigo-500"> Create an Account</Link>
            </div>
        </div>
    )
}

export default Login