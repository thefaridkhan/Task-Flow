"use client"
import React, { useContext } from 'react'
import Link from 'next/link'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { login } from '../../services/usersignup'
import { useRouter } from 'next/navigation'
import UserContext from '@/app/api/context/userContext'


const  LoginPage = () => {
  const router =useRouter()
  const context = useContext(UserContext)
  
  async function dosubmit(event){
    event.preventDefault()
    console.log(data)
    if(!data.email || !data.password){
  toast.error("All fields are required",{
    position:"top-center"
  })
  return;
}


    try {
      const result = await login(data)
      console.log(result)
      toast.success("Login success",{
        position:'top-center'
      })
      context.setUser(result.user)
      router.push("/profile/user")
    } catch (error) {
      console.log(error)
      toast.error(error.response.data.message,{
        position:'top-center'
      })
    }
  }
  
  const [data, setdata] = useState({
    email: "",
    password: ""
  })
 return (
  <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4 relative overflow-hidden">

    {/* Glow Effects */}
    <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-[#2ED3A0]/20 blur-[140px] rounded-full"></div>
    <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-purple-500/20 blur-[140px] rounded-full"></div>

    {/* Card */}
    <div className="w-full max-w-md relative z-10">

      <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-xl">

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-white">Welcome Back 👋</h1>
          <p className="text-gray-400 mt-2 text-sm">
            Login to continue managing your tasks
          </p>
        </div>

        <form className="space-y-5" onSubmit={dosubmit}>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2ED3A0] text-white placeholder-gray-500 transition"
              id="email"
              name="email"
              onChange={(event) => {
                setdata({
                  ...data,
                  email: event.target.value,
                })
              }}
              value={data.email}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2ED3A0] text-white placeholder-gray-500 transition"
              id="password"
              name="password"
              onChange={(event) => {
                setdata({
                  ...data,
                  password: event.target.value,
                })
              }}
              value={data.password}
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#2ED3A0] text-black font-semibold text-lg hover:scale-[1.02] hover:bg-[#25b98c] transition-all duration-200 shadow-lg"
          >
            Login
          </button>

          {/* Divider */}
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <div className="flex-1 h-[1px] bg-gray-700"></div>
            OR
            <div className="flex-1 h-[1px] bg-gray-700"></div>
          </div>

          {/* Signup */}
          <p className="text-center text-gray-400 text-sm">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-[#2ED3A0] font-medium hover:underline"
            >
              Create Account
            </Link>
          </p>

        </form>
      </div>

    </div>
  </div>
);
}

export default LoginPage