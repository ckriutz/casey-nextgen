import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Certifications } from "@/components/certifications"
import { Articles } from "@/components/articles"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { OwnersCirclePresentationPage } from "@/pages/owners-circle-presentation"

function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, "").toLowerCase() || "/"
}

function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? normalizePath(window.location.pathname) : "/"
  )

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname))
    }
    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [])

  if (pathname === "/presentations/ownerscircle") {
    return <OwnersCirclePresentationPage />
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Certifications />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
