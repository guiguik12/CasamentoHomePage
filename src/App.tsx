import { Routes, Route } from "react-router-dom"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { HomePage } from "@/pages/HomePage"
import { RsvpPage } from "@/pages/RsvpPage"
import { AccommodationPage } from "@/pages/AccommodationPage"

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-ivory">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rsvp" element={<RsvpPage />} />
          <Route path="/accommodation" element={<AccommodationPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
