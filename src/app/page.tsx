"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [page, setPage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      {/* Header / Navigation */}
      <header className="bg-white shadow-md p-4 fixed top-0 left-0 right-0 z-10">
        <nav className="flex gap-8 justify-center text-gray-700 text-lg font-medium">
          <button
            onClick={() => setPage("home")}
            className={`hover:text-blue-600 transition ${
              page === "home" ? "text-blue-600 font-bold underline" : ""
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setPage("about")}
            className={`hover:text-blue-600 transition ${
              page === "about" ? "text-blue-600 font-bold underline" : ""
            }`}
          >
            About
          </button>
          <button
            onClick={() => setPage("contact")}
            className={`hover:text-blue-600 transition ${
              page === "contact" ? "text-blue-600 font-bold underline" : ""
            }`}
          >
            Contact
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-28 px-6 text-center space-y-16">
        {/* Home */}
        {page === "home" && (
          <section className="max-w-3xl mx-auto">
            <h1 className="text-5xl font-extrabold mb-4 text-gray-800">
              Welcome to Abdul Rehman's Website
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Ye simple aur professional Next.js 15 + Tailwind CSS project hai.
            </p>
            <img
              src="/profile.jpg"
              alt="Home Banner"
              style={{ width: "200px", height: "300px", objectFit: "cover" }}
              className="mx-auto rounded-3xl shadow-2xl w-full max-w-2xl border border-gray-200"
            />
          </section>
        )}

        {/* About */}
        {page === "about" && (
          <section className="max-w-2xl mx-auto text-left bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">About Abdul Rehman</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Mera naam Abdul Rehman hai. Main ek passionate web developer hoon jo 
              modern web technologies ka use karke clean aur responsive websites banata hoon. 
              Mera focus user-friendly design aur performance par hota hai.
            </p>
          </section>
        )}

        {/* Contact */}
        {page === "contact" && (
          <section className="max-w-2xl mx-auto text-left bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">Contact Abdul Rehman</h2>
            <p className="mb-6 text-gray-700 text-lg">
              Aap mujh se yahan email ya phone par rabta kar saktay ho:
            </p>
            <div className="space-y-3 text-lg">
              <a
                href="mailto:abdulrehmanbhatti976@example.com"
                className="block text-blue-600 hover:underline"
              >
                📧 abdulrehmanbhatti976@example.com
              </a>
              <a
                href="tel:+923458229007"
                className="block text-blue-600 hover:underline"
              >
                📞 +92 345 8229007
              </a>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 shadow-inner p-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Abdul Rehman. All rights reserved.
      </footer>
    </div>
  )
}

export default Page
