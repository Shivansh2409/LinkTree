import React, { useEffect, useState } from "react";
import { Instagram, MoreVertical, Asterisk } from "lucide-react";

const App = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Track scroll position for the parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme definition based on state
  const theme = isDarkMode
    ? {
        bg: "bg-[#131313]", // Deep Dark Gray/Black
        text: "text-[#EAE8E1]", // Light Bone text
        cardBg: "bg-[#262626]", // Dark Gray cards
        btnBg: "bg-[#333333]", // Button backgrounds
        icon: "text-[#EAE8E1]",
      }
    : {
        bg: "bg-[#EAE8E1]", // Light Bone background
        text: "text-[#1A1A1A]", // Dark text
        cardBg: "bg-[#DAD8D0]", // Stone cards
        btnBg: "bg-white/90", // Button backgrounds
        icon: "text-black",
      };

  const links = [
    {
      id: "instagram",
      title: "Instagram",
      url: "https://www.instagram.com/rathor_sahab_09?igsh=MXVtNW9wa3h3am85Mg%3D%3D",
    },
    {
      id: "linkedin",
      title: "www.linkedin.com",
      url: "https://www.linkedin.com/in/shivanshrathor/",
    },
    {
      id: "shivansh",
      title: "SHIVANSH",
      url: "https://my-portfolio-mauve-seven-88.vercel.app/",
    },
  ];

  return (
    <div
      className={`min-h-screen ${theme.bg} ${theme.text} font-sans relative flex flex-col items-center overflow-x-hidden transition-colors duration-500 ease-in-out hide-scrollbar`}
    >
      {/* Top Left Icon - Theme Toggle */}
      <div className="fixed top-6 left-6 z-40">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className={`w-10 h-10 ${theme.btnBg} backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-all duration-300`}
          aria-label="Toggle Dark Mode"
        >
          <Asterisk
            size={22}
            className={`${theme.icon} transition-colors duration-300`}
          />
        </button>
      </div>

      {/* --- HERO IMAGE WITH PARALLAX & FADE --- */}
      <div className="w-full h-[55vh] relative overflow-hidden">
        <img
          src="./dp1.jpeg"
          alt="Profile"
          className="w-full h-full object-cover object-top will-change-transform"
          style={{
            // Mask allows the background color to show through, working for both Light and Dark modes
            maskImage:
              "linear-gradient(to bottom, black 50%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 50%, transparent 100%)",

            // Parallax
            transform: `translateY(${scrollY * 0.5}px)`,

            // Fade out
            opacity: Math.max(0, 1 - scrollY / 600),
            objectFit: "cover",
          }}
        />
      </div>

      {/* --- PROFILE CONTENT --- */}
      <div className="w-full max-w-[600px] px-5 flex flex-col items-center -mt-32 z-10 pb-32 transition-colors duration-500">
        {/* Name */}
        <h1
          className={`font-serif text-[2.4rem] ${theme.text} mb-3 tracking-wide drop-shadow-sm`}
        >
          next_gen_dev_
        </h1>

        {/* Bio */}
        <div
          className={`text-center space-y-1 text-[0.9rem] font-medium ${isDarkMode ? "text-gray-300" : "text-[#333]"} mb-5 leading-snug`}
        >
          <p className="flex items-center justify-center gap-1.5">
            The Next Gen Dev 🇮🇳 🎓 Surviving
          </p>
          <p className="flex items-center justify-center gap-1.5">
            Engineering & AKTU exams 💻
          </p>
          <p>Student by Day | Developer by Night</p>
          <p className="flex items-center justify-center gap-1.5 pt-1">
            <span className="text-blue-500 text-lg">🗣</span> Real college
            stories + Coding tips
          </p>
        </div>

        {/* Instagram Icon */}
        <a
          href="https://www.instagram.com/rathor_sahab_09?igsh=MXVtNW9wa3h3am85Mg%3D%3D"
          className={`mb-8 ${theme.text} hover:scale-110 transition-transform duration-200 opacity-90 hover:opacity-100`}
          aria-label="Instagram"
        >
          <Instagram size={30} strokeWidth={1.8} />
        </a>

        {/* --- LINKS STACK --- */}
        <div className="w-full flex flex-col gap-3 items-center">
          {/* Featured Card */}
          <div
            className="w-full group cursor-pointer hover:scale-[1.01] transition-transform duration-200 ease-out mb-1"
            onClick={() => {
              window.open("https://github.com/Shivansh2409", "_blank");
            }}
          >
            <div
              className={`${theme.cardBg} p-2 pb-0 rounded-[2rem] shadow-sm relative overflow-hidden transition-colors duration-500`}
            >
              <div className="w-full aspect-[16/9] bg-black rounded-[1.5rem] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=1000&auto=format&fit=crop"
                  alt="Skeleton Art"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <div className="h-12 px-4 flex items-center justify-between">
                <span
                  className={`font-medium text-[0.9rem] ${isDarkMode ? "text-gray-200" : "text-[#333]"} opacity-90`}
                >
                  Shivansh2409 - GitHub
                </span>
                <button
                  className={`w-8 h-8 flex items-center justify-center rounded-full hover:${isDarkMode ? "bg-white/10" : "bg-black/5"} transition-colors`}
                >
                  <MoreVertical
                    size={16}
                    className={isDarkMode ? "text-gray-400" : "text-gray-600"}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Standard Links */}
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              className={`w-full ${theme.cardBg} h-[3.5rem] rounded-full flex items-center justify-between px-2 pl-6 pr-2 
              shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group cursor-pointer`}
            >
              <div className="w-8"></div>
              <span
                className={`font-medium text-[0.9rem] ${isDarkMode ? "text-gray-200" : "text-[#333]"} opacity-90 tracking-wide`}
              >
                {link.title}
              </span>
              <div
                className={`w-10 h-full flex items-center justify-center rounded-full group-hover:${isDarkMode ? "bg-white/10" : "bg-black/5"} transition-colors`}
              >
                <MoreVertical
                  size={16}
                  className={isDarkMode ? "text-gray-400" : "text-gray-600"}
                />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* --- FLOATING BOTTOM BUTTON --- */}
      <div className="fixed bottom-6 z-50 flex flex-col items-center gap-3 w-full pointer-events-none px-4">
        <a
          href="https://www.instagram.com/next_gen_dev_?igsh=MXRlM3FiYWtyZ3Jveg=="
          className={`pointer-events-auto ${isDarkMode ? "bg-[#333] text-white" : "bg-white text-black"} px-6 py-3.5 rounded-full font-bold text-[0.9rem] shadow-[0_4px_20px_rgba(0,0,0,0.12)] 
          hover:scale-105 transition-transform duration-200 tracking-wide w-auto text-center truncate max-w-full`}
        >
          Join next_gen_dev_ on Instagram
        </a>
        <div className="text-[10px] text-gray-500 font-medium tracking-wide opacity-60 mix-blend-multiply">
          Report &middot; Privacy
        </div>
      </div>
    </div>
  );
};

export default App;
