"use client";
import { useSearch } from '@/hook/useSearch'
import Navigation from '../components/Navigation'
import React, { useState } from 'react'

const page = () => {
  const [input, setInput] = useState("")
  console.log(input)
  const { data } = useSearch(input)
  console.log(data)

  return (
    <div className='w-full min-h-screen bg-black text-white  '>
      <Navigation />
      <div className='w-full mt-5 px-2 flex items-center justify-center flex-col  '>
        <input
          className='border md:w-[30%] w-full p-2 rounded outline-none border-zinc-400 '
          type='search'
          placeholder='Product Searching...'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className='mt-5 w-full p-4 md:flex items-center justify-center flex-wrap gap-4 '>
          {data.map((product) => (
            <div className="md:w-[15.7%] mt-4 md:mt-0 w-full p-4 bg-gradient-to-br from-zinc-700 to-zinc-400 rounded-lg shadow-lg transition-transform hover:scale-105 hover:bg-zinc-500">
              <h2 className="text-lg font-bold text-white mb-1">{product.name}</h2>
              <p className="text-sm text-zinc-200 mb-1">@{product.username}</p>
              <p className="text-sm text-zinc-300 mb-1">{product.email}</p>
              <div className="text-xs text-zinc-100 bg-zinc-900/30 px-2 py-1 mt-2 rounded border border-zinc-500 flex flex-wrap gap-1">
                <span>{product.address.street},</span>
                <span>{product.address.suite},</span>
                <span>{product.address.city},</span>
                <span>{product.address.zipcode}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default page
