"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Login() {

  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const login = () => {

    if(email === "admin@gmail.com" && password === "admin123"){
      router.push("/admin")
    } else {
      alert("Invalid Email or Code")
    }

  }

  return (

    <div className="flex justify-center items-center h-screen bg-gray-900">

      <div className="bg-black text-white p-10 rounded-xl shadow-xl w-80">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Admin Login
        </h2>

        {/* Email Input */}

        <input
          type="email"
          placeholder="Enter Gmail"
          className="border border-gray-600 bg-gray-800 p-2 w-full mb-4 rounded"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        {/* Code Input */}

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter Code"
          className="border border-gray-600 bg-gray-800 p-2 w-full rounded"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        {/* Show Password Option */}

        <div className="flex items-center mt-2 mb-4">
          <input
            type="checkbox"
            onChange={()=>setShowPassword(!showPassword)}
            className="mr-2"
          />
          <span className="text-sm">View Code</span>
        </div>

        {/* Login Button */}

        <button
          onClick={login}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold w-full py-2 rounded"
        >
          Login
        </button>

      </div>

    </div>

  )
}