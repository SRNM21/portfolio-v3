import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL("https://ninogreggregorio.com"),
  title: "Niño Greg Gregorio — Full-Stack Software Developer",
  description:
    "Portfolio of Niño Greg Gregorio, a Full-Stack Software Developer in Pasig building web, mobile, and desktop systems with React, TypeScript, Flutter, Laravel, Python, and Java.",
  authors: [{ name: "Niño Greg Gregorio" }],
  keywords: [
    "Niño Greg Gregorio",
    "Nino Greg Gregorio",
    "niño greg gregorio",
    "nino greg gregorio",
    "Greg Gregorio",
    "greg gregorio",
    "Full-Stack Software Developer",
    "Software Engineer",
    "Pasig",
    "Philippines",
    "React",
    "TypeScript",
    "Flutter",
    "Laravel",
    "Python",
    "Java",
    "PostgreSQL",
    "Supabase",
    "Tailwind CSS",
    "shadcn/ui",
    "Portfolio",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/gregicon.ico",
  },
  openGraph: {
    type: "profile",
    firstName: "Niño Greg",
    lastName: "Gregorio",
    username: "SRNM21",
    locale: "en_US",
    siteName: "Niño Greg Gregorio",
    url: "https://ninogreggregorio.com/",
    title: "Niño Greg Gregorio — Full-Stack Software Developer",
    description:
      "Self-taught full-stack software developer building web, mobile, and desktop applications with React, TypeScript, Flutter, Laravel, Python, and Java.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Niño Greg Gregorio — Full-Stack Software Developer portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Niño Greg Gregorio — Full-Stack Software Developer",
    description:
      "Self-taught full-stack software developer building web, mobile, and desktop applications with React, TypeScript, Flutter, Laravel, Python, and Java.",
    images: [
      {
        url: "/og-image.png",
        alt: "Niño Greg Gregorio — Full-Stack Software Developer portfolio preview",
      },
    ],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://ninogreggregorio.com/#website",
      url: "https://ninogreggregorio.com/",
      name: "Niño Greg Gregorio",
      description: "Portfolio of Niño Greg Gregorio, Full-Stack Software Developer.",
      inLanguage: "en",
      publisher: {
        "@id": "https://ninogreggregorio.com/#person",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://ninogreggregorio.com/#profilepage",
      url: "https://ninogreggregorio.com/",
      name: "Niño Greg Gregorio — Full-Stack Software Developer",
      dateModified: "2026-12-14",
      isPartOf: {
        "@id": "https://ninogreggregorio.com/#website",
      },
      mainEntity: {
        "@id": "https://ninogreggregorio.com/#person",
      },
    },
    {
      "@type": "Person",
      "@id": "https://ninogreggregorio.com/#person",
      name: "Niño Greg Gregorio",
      alternateName: ["Nino Greg Gregorio", "Greg Gregorio"],
      jobTitle: "Full-Stack Software Developer",
      description:
        "I'm a self-taught programmer who loves logic, algorithms, and cracking problems. I'm always eager to learn something new, and I like building tools that make life easier.",
      url: "https://ninogreggregorio.com/",
      email: "mailto:ninogregigregorio@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pasig",
        addressCountry: "PH",
      },
      sameAs: [
        "https://github.com/SRNM21",
        "https://www.linkedin.com/in/gregorio-greg/",
      ],
      knowsAbout: [
        "Full-Stack Software Development",
        "React",
        "TypeScript",
        "JavaScript",
        "Flutter",
        "Dart",
        "Laravel",
        "PHP",
        "Python",
        "Java",
        "C++",
        "C#",
        "VB.NET",
        "PostgreSQL",
        "MariaDB",
        "MySQL",
        "Supabase",
        "Tailwind CSS",
        "shadcn/ui",
        "Algorithms",
        "Software Architecture",
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://ninogreggregorio.com/#projects",
      name: "Selected Software Projects by Niño Greg Gregorio",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "Logic Gates Visualization",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
            description:
              "Interactive digital circuit simulator built on HTML5 Canvas with Zustand state management and real-time signal propagation.",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "Tiktok Product Scraping App (TPSA)",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Android, iOS",
            description:
              "Flutter mobile scraping utility for automated extraction and database synchronization of TikTok apparel product data.",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareApplication",
            name: "Tiktok Product Management System (TPMS)",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "E-commerce catalog dashboard built with React, TanStack, and Supabase with outfit curation and batch scraping ingestion.",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareApplication",
            name: "Keysi Notes",
            applicationCategory: "ProductivityApplication",
            operatingSystem: "Android, iOS",
            description:
              "Encrypted Flutter mobile note, private vault, and task management application backed by SQLite.",
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "SoftwareApplication",
            name: "Communication Tool for the Deaf and Mute",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Android, iOS",
            description:
              "Offline-first assistive Flutter mobile application supporting sign gesture presets, text-to-speech, and bilingual English/Tagalog speech-to-text.",
          },
        },
      ],
    },
  ],
}

const themeInitScript = `(function(){try{var saved=localStorage.getItem("theme");if(saved==="dark"||(!saved&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark");}else{document.documentElement.classList.remove("dark");}}catch(e){}})();`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/10">
        <TooltipProvider delayDuration={200}>
          {children}
          <Toaster position="bottom-right" />
        </TooltipProvider>
      </body>
    </html>
  )
}
