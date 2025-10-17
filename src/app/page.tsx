'use client'

import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  const handleRedirect = () => {
    router.push('/portal')
  }

  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Football Manager 26 UI</h1>
        <p className="text-lg mb-8">Click the button below to enter the portal.</p>
        <button
          onClick={handleRedirect}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Go to Portal
        </button>
      </div>
    </div>
  )
}
