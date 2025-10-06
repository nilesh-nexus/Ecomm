'use client'
import { LuBadgeInfo } from "react-icons/lu"
import { useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"
const ForgotPassword = () => {
    const router = useRouter();
    const [email, setEmail] = useState("")
    const [isEmailValidated, setIsEmailValidated] = useState(false)
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const validateEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
        console.log(email);
        const res = await axios.post("http://localhost:5000/validate-email", { email })
        if (res.data.isValid) {
            setIsEmailValidated(true)
        } else {
            setError("Account not found for this email.")
            setIsEmailValidated(false)
        }
    } catch (err) {
        setError("Something went wrong. Please try again.")
    } finally {
        setLoading(false)
    }
}

const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (password !== confirmPassword) {
        setError("Passwords do not match")
        return
    }

    try {
        const res = await axios.post("http://localhost:5000/change-password", {
            email,
            password,
        })
        if (res.data.success) {
            alert("Password changed successfully!")
            router.push('/login')
        } else {
            setError("Failed to change password")
        }
    } catch (err) {
        setError("Something went wrong. Please try again.")
    }
  }

  return (
    <div className="flex flex-col justify-center px-6 py-12">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex items-center justify-center gap-1.5 mt-10">
          <LuBadgeInfo size={32} className="text-teal-700" />
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-gray-900">
            Reset Password
          </h2>
        </div>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
        <form
          onSubmit={isEmailValidated ? handleChangePassword : validateEmail}
          className="space-y-5"
        >
          <div>
            <label htmlFor="email">Enter Email Address</label>
            <div className="mt-2">
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full bg-white px-3 py-1.5 rounded-md outline-1 
                -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 
                focus:outline-teal-700"
                required
              />
            </div>
          </div>

          {isEmailValidated && (
            <div>
              <div>
                <label htmlFor="password">Password</label>
                <div className="mt-2">
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full bg-white px-3 py-1.5 rounded-md outline-1 
                    -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 
                    focus:outline-teal-700"
                    required
                  />
                </div>
              </div>
              <div className="mt-2">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="mt-2">
                  <input
                    type="password"
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="block w-full bg-white px-3 py-1.5 rounded-md outline-1 
                    -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 
                    focus:outline-teal-700"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-teal-900 px-3 py-1.5 
              text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 
              focus-visible:outline-2 focus-visible:outline-offset-2 
              focus-visible:outline-indigo-600 disabled:opacity-50"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isEmailValidated
                ? "Change Password"
                : "Validate Email"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword
