
import React, { useState, useEffect } from "react";

const AtikoSuperCare = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

    const [selectedCaregiver, setSelectedCaregiver] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const caregivers = [
    {
      id: 1,
      name: "Anjali Sharma",
      role: "Senior Nurse",
      experience: "8+ years",
      patients: 1200,
      rating: 4.9,
      reviews: 342,
      img: "public/images/caregiver1.jpeg",
      specialization: ["Critical Care", "Wound Care", "Medication Management"],
      languages: ["Hindi", "English", "Marathi"],
      verified: true,
      certified: true,
      about: "Experienced senior nurse specializing in post-surgery care and chronic disease management. Compassionate and dedicated to patient well-being."
    },
    {
      id: 2,
      name: "Rohit Verma",
      role: "Home Care Specialist",
      experience: "6+ years",
      patients: 850,
      rating: 4.8,
      reviews: 256,
      img: "/images/caregiver4.jpeg",
      specialization: ["Elder Care", "Mobility Support", "Daily Living Assistance"],
      languages: ["Hindi", "English"],
      verified: true,
      certified: true,
      about: "Dedicated home care specialist with expertise in elderly care and rehabilitation support. Focused on maintaining independence and dignity."
    },
    {
      id: 3,
      name: "Pooja Singh",
      role: "Physio Assistant",
      experience: "5+ years",
      patients: 950,
      rating: 4.9,
      reviews: 289,
      img: "/images/caregiver2.jpeg",
      specialization: ["Geriatric Physiotherapy", "Exercise Therapy", "Pain Management"],
      languages: ["Hindi", "English", "Punjabi"],
      verified: true,
      certified: true,
      about: "Skilled physiotherapy assistant helping patients regain mobility and strength. Trained in therapeutic exercises and rehabilitation techniques."
    },
    {
      id: 4,
      name: "Amit Patel",
      role: "Elder Care Expert",
      experience: "10+ years",
      patients: 1500,
      rating: 5.0,
      reviews: 478,
      img: "/images/caregiver3.jpeg",
      specialization: ["Dementia Care", "24/7 Support", "Palliative Care"],
      languages: ["Hindi", "English", "Gujarati"],
      verified: true,
      certified: true,
      about: "Expert in elderly care with over a decade of experience. Specialized in dementia and palliative care with a gentle, patient-centered approach."
    }
  ];

  const openModal = (caregiver) => {
    setSelectedCaregiver(caregiver);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCaregiver(null);
    document.body.style.overflow = 'unset';
  };
  
  // Navigation items with scroll targets
  const navItems = [
    { name: "Home", target: "home" },
    { name: "Services", target: "services" },
    { name: "Doctors", target: "doctors" },
    { name: "Pharmacy", target: "pharmacy" },
    { name: "Caregivers", target: "caregivers" },
    { name: "Contact", target: "contact" }
  ];

  // Service categories
  const serviceCategories = [
    { 
      name: "Doctor Discovery", 
      
      description: "AI-based recommendations with availability filtering and verified profiles", 
      image: "public/images/doctor.png"
    },
    { 
      name: "Pharmacy", 
   
      description: "Complete medicine catalog, prescription upload, and doorstep delivery", 
      image: "/images/pharmacy_img.png"
    },
    { 
      name: "Lab Tests", 
     
      description: "Home sample collection with digital reports delivered securely", 
      image: "public/images/labority.jpeg"
    },
    { 
      name: "Home-Care", 
      
      description: "Professional nursing, physiotherapy, elder care with real-time tracking", 
      image: "public/images/homeservice.jpeg"
    },
    { 
      name: "Caregiver", 
     
      description: "KYC verified professionals with schedule management and tracking", 
      image: "public/images/caregiver.jpeg"
    },
    { 
      name: "AI Assistant", 
    
      description: "OpenAI integration for medical recommendations and doctor support", 
      image: "public/images/ai_assistant.jpeg"
    },
  ];

  // App downloads
  const stores = [
    { name: "Google Play", icon: "📱", link: "#" },
    { name: "App Store", icon: "🍎", link: "#" }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Patient",
      content: "Atiko SuperCare made healthcare accessible for my elderly parents. The home nursing service is exceptional!",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Dr. Rajesh Kumar",
      role: "Cardiologist",
      content: "The AI assistant helps me provide better preliminary guidance to patients before consultations.",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Ananya Patel",
      role: "Family Caregiver",
      content: "Managing my mother's care schedule through the app has reduced so much stress. Highly recommended!",
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    }
  ];

  // Stats section
  const stats = [
    { value: "500+", label: "Verified Doctors" },
    { value: "25K+", label: "Happy Patients" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Support Available" }
  ];

  // Handle scroll to section
  const scrollToSection = (target) => {
    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(target);
      setIsMenuOpen(false);
    }
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.hamburger')) {
        setIsMenuOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Update active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.target));
      const scrollPosition = window.scrollY + 100; // Adjust for header height
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].target);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans bg-gradient-to-b from-blue-50 to-white min-h-screen">
      {/* Hero Section */}

<header id="home" className="relative min-h-screen overflow-hidden bg-[#eef5ff] font-[\'Plus_Jakarta_Sans\',sans-serif]">

  {/* ── Keyframe Animations ── */}
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(30px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeSlideRight {
      from { opacity: 0; transform: translateX(-24px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes gradientShift {
      0%, 100% { background-position: 0% 50%; }
      50%       { background-position: 100% 50%; }
    }
    @keyframes pulseRing {
      0%  { transform: scale(0.88); opacity: 0.75; }
      70% { transform: scale(1.18); opacity: 0; }
      100%{ transform: scale(0.88); opacity: 0; }
    }
    @keyframes greenPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.55); }
      50%       { box-shadow: 0 0 0 7px rgba(34,197,94,0); }
    }
    @keyframes orbFloat1 {
      0%, 100% { transform: translate(0,0) scale(1); }
      40%       { transform: translate(20px,-16px) scale(1.05); }
      70%       { transform: translate(-10px,10px) scale(0.97); }
    }
    @keyframes orbFloat2 {
      0%, 100% { transform: translate(0,0); }
      40%       { transform: translate(-18px,14px); }
      70%       { transform: translate(14px,-10px); }
    }
    @keyframes countUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes underlineGrow {
      from { width: 0; }
      to   { width: 100%; }
    }

    .anim-logo   { animation: fadeSlideRight 0.6s 0.05s ease both; }
    .anim-nav    { animation: fadeSlideUp    0.6s 0.15s ease both; }
    .anim-badge  { animation: fadeSlideRight 0.7s 0.20s ease both; }
    .anim-h1     { animation: fadeSlideUp    0.8s 0.35s ease both; }
    .anim-p      { animation: fadeSlideUp    0.8s 0.50s ease both; }
    .anim-btns   { animation: fadeSlideUp    0.8s 0.65s ease both; }
    .anim-trust  { animation: fadeSlideUp    0.8s 0.78s ease both; }
    .anim-stats  { animation: fadeSlideUp    0.8s 0.90s ease both; }

    .stat-d0 { animation: countUp 0.6s 1.05s ease both; opacity: 0; animation-fill-mode: forwards; }
    .stat-d1 { animation: countUp 0.6s 1.17s ease both; opacity: 0; animation-fill-mode: forwards; }
    .stat-d2 { animation: countUp 0.6s 1.29s ease both; opacity: 0; animation-fill-mode: forwards; }
    .stat-d3 { animation: countUp 0.6s 1.41s ease both; opacity: 0; animation-fill-mode: forwards; }

    .orb1 { animation: orbFloat1  9s ease-in-out infinite; }
    .orb2 { animation: orbFloat2 11s ease-in-out infinite; }
    .logo-pulse { animation: pulseRing 2.5s ease-out infinite; }
    .green-dot  { animation: greenPulse 1.8s ease-in-out infinite; }

    .gradient-text-anim {
      background: linear-gradient(135deg, #1d4ed8 0%, #0891b2 50%, #1d4ed8 100%);
      background-size: 200% 100%;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradientShift 3s ease infinite;
    }
    .hero-underline {
      animation: underlineGrow 0.9s 1.0s ease both;
      width: 0;
      animation-fill-mode: forwards;
    }

    .store-btn:hover   { transform: translateY(-3px) !important; }
    .stat-item:hover   { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(37,99,235,0.12); }
    .dl-nav-btn:hover  { transform: translateY(-1px); box-shadow: 0 8px 22px rgba(29,78,216,0.40) !important; }
  `}</style>

  {/* ════════════════════════════════════════
      BG LAYER
  ════════════════════════════════════════ */}
  <div className="absolute inset-0 z-0">

    {/* Dot-grid texture */}
    <div
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: "radial-gradient(rgba(37,99,235,0.09) 1.5px, transparent 1.5px)",
        backgroundSize: "28px 28px",
      }}
    />

    {/* Ambient orbs */}
    <div className="orb1 absolute top-24 left-10 w-72 h-72 rounded-full z-0 pointer-events-none"
      style={{ background: "radial-gradient(circle, rgba(37,99,235,0.13) 0%, transparent 72%)" }} />
    <div className="orb2 absolute bottom-24 left-40 w-60 h-60 rounded-full z-0 pointer-events-none"
      style={{ background: "radial-gradient(circle, rgba(6,182,212,0.10) 0%, transparent 72%)" }} />

    {/* ── LEFT white-to-transparent gradient (text backdrop) ── */}
    <div className="absolute inset-0 z-10"
      style={{
        background: "linear-gradient(to right, #eef5ff 0%, #eef5ff 10%, rgba(238,245,255,0.93) 26%, rgba(238,245,255,0.60) 42%, rgba(238,245,255,0.10) 60%, transparent 100%)"
      }}
    />

    {/* ── DOCTOR BG IMAGE (right 65%) ── */}
    <div className="absolute top-0 right-0 w-full md:w-[105%] h-full z-0">
      <img
        src="/images/hero_img.jpeg"
        alt="Doctor"
        className="w-full h-full object-cover object-top"
        onError={(e) => {
          e.target.src =
            "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1400&auto=format&fit=crop&q=85";
        }}
      />
      {/* Top fade */}
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, rgba(238,245,255,0.55) 0%, transparent 14%, transparent 78%, rgba(238,245,255,0.95) 100%)" }}
      />
    </div>

    {/* Mobile image overlay so text stays readable */}
    <div className="absolute inset-0 bg-[#eef5ff]/80 z-20 md:hidden" />
  </div>

  {/* ════════════════════════════════════════
      NAVBAR
  ════════════════════════════════════════ */}
  <nav className="relative z-30 bg-white/90 backdrop-blur-md border-b border-blue-50 shadow-sm">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">

      {/* Logo */}
      <div className="anim-logo flex items-center space-x-2 cursor-pointer">
        <div className="relative w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
          <span className="text-white font-black text-xl"><img src="/images/atiko-logo.png" alt="" /></span>
          <div className="logo-pulse absolute inset-[-4px] rounded-[14px] border-2 border-blue-400/40" />
        </div>
        <span className="text-xl font-extrabold text-gray-900 tracking-tight">
          Atiko <span className="text-blue-600">SuperCare</span>
        </span>
      </div>

      {/* Desktop Nav */}
      <div className="anim-nav hidden md:flex space-x-1 text-gray-600 font-medium items-center">
        {navItems.map((item) => (
          <a
            key={item.target}
            href={`#${item.target}`}
            onClick={(e) => { e.preventDefault(); scrollToSection(item.target); }}
            className={`cursor-pointer relative px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
              activeSection === item.target
                ? "text-blue-600 font-bold bg-blue-50"
                : "hover:text-blue-600 hover:bg-blue-50/60"
            }`}
          >
            {item.name}
            {activeSection === item.target && (
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" />
            )}
          </a>
        ))}
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden z-50 p-2 rounded-lg hover:bg-blue-50 transition"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        <div className={`w-6 h-0.5 bg-gray-800 mb-1.5 transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
        <div className={`w-6 h-0.5 bg-gray-800 mb-1.5 transition-all duration-300 ${isMenuOpen ? "opacity-0 scale-x-0" : ""}`} />
        <div className={`w-6 h-0.5 bg-gray-800 transition-all duration-300 ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Desktop CTA */}
      <button className="dl-nav-btn hidden md:block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md shadow-blue-200 transition-all duration-200">
        Download App
      </button>
    </div>

    {/* Mobile Dropdown */}
    {isMenuOpen && (
      <div className="absolute top-full left-4 right-4 mt-2 md:hidden bg-white/98 backdrop-blur-xl shadow-2xl shadow-blue-100 rounded-2xl py-5 z-50 border border-blue-50"
        style={{ animation: "fadeSlideUp 0.25s ease" }}
      >
        <div className="flex flex-col space-y-1 px-4">
          {navItems.map((item) => (
            <a
              key={item.target}
              href={`#${item.target}`}
              onClick={(e) => { e.preventDefault(); scrollToSection(item.target); setIsMenuOpen(false); }}
              className={`py-2.5 px-4 text-base font-semibold rounded-xl transition-all ${
                activeSection === item.target
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {item.name}
            </a>
          ))}
          <button className="mt-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-md transition transform hover:scale-[1.02]">
            Download App
          </button>
        </div>
      </div>
    )}
  </nav>

  {/* ════════════════════════════════════════
      HERO CONTENT
  ════════════════════════════════════════ */}
  <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-24">
    <div className="flex flex-wrap items-center">

      {/* ── LEFT CONTENT ── */}
      <div className="w-full md:w-1/2 lg:w-[48%]">
        <div className="max-w-xl">

          {/* Badge */}
          <div className="anim-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200/70 mb-6">
            <span
              className="green-dot w-2 h-2 rounded-full bg-green-500 inline-block"
            />
            <span className="text-xs font-bold text-blue-700 tracking-wide">
              India's Most Trusted Health Platform
            </span>
          </div>

          {/* Heading */}
          <h1 className="anim-h1 text-4xl md:text-5xl lg:text-[3.4rem] font-black text-gray-900 mb-5 leading-[1.12] tracking-tight">
            Healthcare,{" "}
            <span className="relative inline-block">
              <span className="gradient-text-anim font-black">
                Delivered
              </span>
              {/* animated underline */}
              {/* <svg
                className="absolute -bottom-2 left-0 overflow-visible"
                style={{ width: "100%" }}
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  className="hero-underline"
                  d="M2 9 Q50 2 100 9 Q150 16 198 9"
                  stroke="url(#hGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <defs>
                  <linearGradient id="hGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg> */}
            </span>
            {" "}with{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent italic"
                style={{ fontFamily: "'Georgia', serif" }}>
                Care
              </span>
              <span className="absolute bottom-1 left-0 right-0 h-3 bg-blue-100 -skew-x-12 rounded-full -z-0 opacity-70" />
            </span>
          </h1>

          {/* Description */}
          <p className="anim-p text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
            One platform for{" "}
            <strong className="text-blue-700 font-bold">doctor consultations</strong>,
            pharmacy, lab tests, home nursing, and AI-powered assistance —
            trusted by thousands of families across India.
          </p>

          {/* ── CTA Store Buttons ── */}
          <div className="anim-btns flex flex-wrap gap-4 mb-8">

            {/* Google Play */}
            <a
              href="#"
              className="store-btn group flex items-center space-x-3 bg-gray-900 text-white px-5 py-3.5 rounded-2xl transition-all duration-300 shadow-lg shadow-gray-900/25 hover:bg-gray-800 hover:shadow-xl border border-gray-700/60"
            >
              <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                <path d="M1.5 0.8L13.8 13L1.5 25.2C1.1 24.9 0.8 24.4 0.8 23.8V2.2C0.8 1.6 1.1 1.1 1.5 0.8Z" fill="#00D4FF"/>
                <path d="M18.2 8.5L13.8 13L1.5 0.8C1.8 0.5 2.2 0.3 2.7 0.5L18.2 8.5Z" fill="#00E676"/>
                <path d="M18.2 17.5L2.7 25.5C2.2 25.7 1.8 25.5 1.5 25.2L13.8 13L18.2 17.5Z" fill="#FF5252"/>
                <path d="M23.2 13C23.2 13.7 22.8 14.3 22.2 14.6L18.2 17.5L13.8 13L18.2 8.5L22.2 11.4C22.8 11.7 23.2 12.3 23.2 13Z" fill="#FFD740"/>
              </svg>
              <div className="text-left">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">GET IT ON</p>
                <p className="font-bold text-white text-[15px] leading-tight">Google Play</p>
              </div>
            </a>

            {/* App Store */}
            <a
              href="#"
              className="store-btn group flex items-center space-x-3 bg-white text-gray-900 px-5 py-3.5 rounded-2xl transition-all duration-300 shadow-lg shadow-blue-100 hover:shadow-xl border border-blue-100"
            >
              <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="#1d4ed8">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">Download on</p>
                <p className="font-bold text-gray-900 text-[15px] leading-tight">App Store</p>
              </div>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="anim-trust flex flex-wrap items-center gap-3 text-sm text-gray-600">
            {["ISO 27001 Certified", "Secure Payments", "Real-time Tracking"].map((badge, i) => (
              <span
                key={i}
                className="flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-blue-100 px-3 py-1.5 rounded-full shadow-sm text-xs font-semibold transition-all hover:border-blue-300 hover:bg-blue-50/60"
              >
                <span className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 text-[10px] font-bold">✓</span>
                </span>
                {badge}
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* Right spacer — image lives in absolute bg layer */}
      <div className="hidden md:block md:w-1/2 lg:w-[52%]" />
    </div>
  </div>

  {/* ════════════════════════════════════════
      STATS BAR
  ════════════════════════════════════════ */}
  <div className="anim-stats relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 pb-10 mt-4">
    <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl shadow-blue-100/60 border border-blue-50 p-6 md:p-8 max-w-4xl">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`stat-item stat-d${index} text-center transition-all duration-300 cursor-default`}
          >
            <div
              className="text-2xl md:text-3xl font-black mb-1"
              style={{
                background: "linear-gradient(135deg, #1d4ed8, #06b6d4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {stat.value}
            </div>
            <div className="text-xs md:text-sm text-gray-500 font-medium mb-2">
              {stat.label}
            </div>
            <div className="w-10 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full" />
          </div>
        ))}
      </div>
    </div>
  </div>

  {/* ════════════════════════════════════════
      BOTTOM WAVE
  ════════════════════════════════════════ */}
  <div className="absolute bottom-0 left-0 right-0 z-10">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
      <path
        fill="#ffffff"
        fillOpacity="1"
        d="M0,64L48,74.7C96,85,192,107,288,106.7C384,107,480,85,576,80C672,75,768,85,864,101.3C960,117,1056,139,1152,138.7C1248,139,1344,117,1392,106.7L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
      />
    </svg>
  </div>

</header>

      {/* Services Section */}
      {/* <section id="services" className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Our Comprehensive Services
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Complete <span className="text-blue-600">Care Ecosystem</span>
          </h2>
          <p className="text-gray-600 mt-4">
            From doctor discovery to home-care, everything integrated in one unified platform as per the application scope.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories.map((service, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-3xl mx-auto group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mt-4 text-center">{service.name}</h3>
                <p className="text-gray-500 mt-3 text-center text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-5 flex justify-center">
                  <button className="text-blue-600 font-medium text-sm flex items-center hover:text-blue-800 transition">
                    Learn more <span className="ml-1">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-3.5 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            Book a Free Consultation
          </button>
        </div>
      </section> */}

      <section id="services" className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
  {/* <div className="text-center max-w-3xl mx-auto mb-16">
    <div className="inline-block bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
      Our Comprehensive Services
    </div>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      Complete <span className="text-blue-600">Care Ecosystem</span>
    </h2>
    <p className="text-gray-600 mt-4">
      From doctor discovery to home-care, everything integrated in one unified platform as per the application scope.
    </p>
  </div> */}

  <div className="text-center max-w-4xl mx-auto mb-20 px-4">
  {/* Animated badge */}
  <div className="relative inline-flex items-center justify-center mb-6">
    <div className="absolute inset-0 bg-indigo-200 rounded-full blur-lg opacity-70 animate-pulse"></div>
    <div className="relative bg-gradient-to-r from-indigo-100 to-blue-100 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider border border-indigo-200/50 shadow-sm animate-fade-in">
      ✦ Our Comprehensive Services
    </div>
  </div>

  {/* Main Heading with gradient and animation */}
  <div className="relative">
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight animate-slide-up">
      Complete{" "}
      <span className="relative inline-block">
        <span className="relative z-10 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient">
          Care Ecosystem
        </span>
        <span className="absolute bottom-2 left-0 right-0 h-3 bg-blue-200/30 -skew-x-12 rounded-full blur-sm"></span>
      </span>
    </h2>
    
    {/* Decorative elements */}
    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
    <div className="absolute -bottom-10 right-1/4 w-32 h-32 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
  </div>

  {/* Description with fade animation */}
  <div className="relative max-w-2xl mx-auto animate-fade-in-up">
    <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
      From doctor discovery to home-care, everything integrated in one unified platform 
      <span className="relative ml-2 font-semibold text-blue-600 inline-block">
        as per the application scope
        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
      </span>
    </p>
    
    {/* Feature highlights */}
    <div className="flex flex-wrap items-center justify-center gap-4 mt-8 text-sm text-gray-500">
      <span className="inline-flex items-center px-3 py-1 bg-white rounded-full shadow-sm border border-gray-100 animate-fade-in">
        <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
        500+ Verified Doctors
      </span>
      <span className="inline-flex items-center px-3 py-1 bg-white rounded-full shadow-sm border border-gray-100 animate-fade-in animation-delay-150">
        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
        24/7 Care Support
      </span>
      <span className="inline-flex items-center px-3 py-1 bg-white rounded-full shadow-sm border border-gray-100 animate-fade-in animation-delay-300">
        <span className="w-2 h-2 bg-purple-500 rounded-full mr-2 animate-pulse"></span>
        AI Powered Assistance
      </span>
    </div>
  </div>
</div>

  {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {serviceCategories.map((service, idx) => (
      <div
        key={idx}
        className="group relative bg-cover bg-center bg-no-repeat rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
        style={{
          backgroundImage: `url(${service.image})`,
        }}
      >

        <div className="absolute inset-0 transition-colors duration-300"></div>
        
      
        <div className="relative z-10 p-6 flex flex-col items-center justify-center min-h-[300px] text-white">
         
          <h3 className="text-2xl font-bold text-white mb-2 text-center drop-shadow-md">
            {service.name}
          </h3>
          <p className="text-white/90 text-center text-sm leading-relaxed max-w-xs drop-shadow">
            {service.description}
          </p>
          <div className="mt-6">
            <a
              href={`#service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="inline-flex items-center px-6 py-2.5 bg-white text-blue-700 rounded-full text-sm font-semibold hover:bg-blue-50 transition shadow-lg hover:shadow-xl transform hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
               
                console.log(`Show details for ${service.name}`);
                
              }}
            >
              Learn more <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </div>
    ))}
  </div> */}

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {serviceCategories.map((service, idx) => (
    <div
      key={idx}
      className="group relative bg-cover bg-center bg-no-repeat rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 cursor-pointer"
      style={{
        backgroundImage: `url(${service.image})`,
      }}
    >
      {/* Dynamic Overlay - changes on hover */}
      {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 group-hover:from-black/80 group-hover:via-black/50 group-hover:to-black/30 transition-all duration-500"></div> */}
      
      {/* Scale effect on background image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
        style={{
          backgroundImage: `url(${service.image})`,
          zIndex: -1
        }}>
      </div>
      
      {/* Content - positioned at BOTTOM */}
      <div className="relative z-10 p-6 flex flex-col items-start justify-end min-h-[380px] h-full text-white">
        
        {/* Top icon - visible on hover */}
        <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0">
          <span className="text-3xl drop-shadow-lg">{service.icon}</span>
        </div>
        
        {/* Bottom aligned content */}
        <div className="w-full transform transition-all duration-500 translate-y-6 group-hover:translate-y-0">
          <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
            {service.name}
          </h3>
          
          {/* Description - hidden by default, visible on hover */}
          <p className="text-white/0 group-hover:text-white/90 text-sm leading-relaxed max-w-xs drop-shadow-lg transition-all duration-500 delay-100 h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 mb-3">
            {service.description}
          </p>
          
          {/* Learn More Button - appears on hover */}
          <div className="transform transition-all duration-500 delay-200 opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0">
            <a
              href={`#service-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="inline-flex items-center px-5 py-2 bg-white text-blue-700 rounded-full text-xs font-semibold hover:bg-blue-50 transition shadow-lg hover:shadow-xl transform hover:scale-105 border border-white/30"
              onClick={(e) => {
                e.preventDefault();
                console.log(`Show details for ${service.name}`);
              }}
            >
              Learn more <span className="ml-1.5">→</span>
            </a>
          </div>
        </div>
        
        {/* Bottom gradient indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
      </div>
    </div>
  ))}
</div>

  <div className="mt-16 text-center">
    <button
      onClick={() => {
        // Handle contact section scroll
        console.log('Scroll to contact');
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }}
      className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-3.5 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition transform hover:scale-105"
    >
      Book a Free Consultation
    </button>
  </div>
</section>

      {/* Testimonials Section */}
      {/* <section id="doctors" className="bg-gradient-to-b from-white to-blue-50 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block bg-amber-50 text-amber-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Loved by Patients & Doctors
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              What Our <span className="text-blue-600">Users Say</span>
            </h2>
            <p className="text-gray-600 mt-4">
              Trusted by thousands of patients, doctors, and caregivers across India
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition"
              >
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-bold text-gray-800">{testimonial.name}</div>
                    <div className="text-sm text-blue-600">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.content}"</p>
                <div className="flex mt-4 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <div className="inline-block bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2.5 rounded-full text-lg font-bold shadow-lg">
              4.9/5 Average Rating from 2,500+ Reviews
            </div>
          </div>
        </div>
      </section> */}

      <section id="doctors" className="relative bg-gradient-to-b from-white to-blue-50/20 py-20 md:py-28 overflow-hidden">
  {/* Decorative Background Elements */}
  <div className="absolute inset-0 z-0">
    <div className="absolute top-16 right-16 w-64 h-64 bg-blue-100 rounded-full filter blur-3xl opacity-20"></div>
    <div className="absolute bottom-16 left-16 w-72 h-72 bg-indigo-100 rounded-full filter blur-3xl opacity-20"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-100 rounded-full filter blur-3xl opacity-10"></div>
  </div>

  <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Header */}
    <div className="text-center max-w-4xl mx-auto mb-20">
    
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
        What Our <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">Community</span> Says
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
        Trusted by thousands of patients, doctors, and caregivers across India
      </p>
    </div>
    
    {/* Testimonials Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
      {testimonials.map((testimonial, index) => (
        <div 
          key={index} 
          className="group bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-6 cursor-pointer relative overflow-hidden"
          onClick={() => testimonial.role.includes('Doctor') && router.push(`/doctors/${testimonial.id}`)}
        >
          {/* Quote Icon */}
          <div className="absolute top-8 right-8 text-8xl text-blue-50/30 group-hover:text-blue-100 transition-all duration-500">"</div>
          
          {/* User Image and Info */}
          <div className="flex items-center mb-8">
            <div className="relative">
              <img 
                src={testimonial.image} 
                alt={testimonial.name} 
                className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-xl group-hover:scale-110 group-hover:rotate-2 transition-all duration-500"
              />
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full border-3 border-white"></div>
            </div>
            <div className="ml-6">
              <h4 className="font-bold text-gray-900 text-xl group-hover:text-blue-600 transition-colors duration-300">
                {testimonial.name}
              </h4>
              <p className="text-base text-gray-500 mt-1 flex items-center">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                {testimonial.role}
              </p>
            </div>
          </div>
          
          {/* Testimonial Content */}
          <blockquote className="text-gray-700 text-lg leading-relaxed font-medium mb-6 relative z-10 group-hover:text-gray-900 transition-colors duration-300">
            "{testimonial.content}"
          </blockquote>
          
          {/* Rating Stars */}
          <div className="flex items-center justify-between">
            <div className="flex text-amber-400 text-2xl gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="group-hover:text-amber-500 transition-colors duration-300">★</span>
              ))}
            </div>
            <span className="text-xs text-gray-500 font-semibold bg-gray-100 px-4 py-1.5 rounded-full">
              Verified {testimonial.role.includes('Patient') ? 'Patient' : 'Doctor'}
            </span>
          </div>
          
          {/* Decorative Line */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
        </div>
      ))}
    </div>
    
    {/* Navigation Button - Doctor Page */}
    <div className="mt-16 text-center">
      <button 
        onClick={() => router.push('/doctors')}
        className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-10 py-4 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:rotate-1 cursor-pointer group"
      >
        <span>View All Doctors</span>
        <svg 
          className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
    </div>
    
    {/* Rating Summary Card */}
    <div className="mt-24 text-center">
     
      
      {/* Trust Badges */}
      <div className="flex flex-wrap justify-center items-center gap-8 mt-12">
        <div className="flex items-center text-gray-700 bg-white px-6 py-3 rounded-full shadow-md border border-gray-100">
          <span className="text-green-500 mr-2 text-xl">✓</span>
          <span className="font-medium">Verified Reviews</span>
        </div>
        <div className="flex items-center text-gray-700 bg-white px-6 py-3 rounded-full shadow-md border border-gray-100">
          <span className="text-blue-500 mr-2 text-xl">✓</span>
          <span className="font-medium">500+ Doctors</span>
        </div>
        <div className="flex items-center text-gray-700 bg-white px-6 py-3 rounded-full shadow-md border border-gray-100">
          <span className="text-indigo-500 mr-2 text-xl">✓</span>
          <span className="font-medium">10k+ Happy Patients</span>
        </div>
      </div>
    </div>
  </div>
</section>

{/*      
      <section id="caregivers" className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Four Dedicated Applications
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Tailored Solutions for <span className="text-blue-600">Every Role</span>
          </h2>
          <p className="text-gray-600 mt-4">
            Unified ecosystem with specialized interfaces for different user roles
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      
          <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-3xl border border-blue-100 hover:border-blue-200 hover:shadow-lg transition">
            <div className="text-5xl mb-4">👤</div>
            <h3 className="text-xl font-bold mt-2">Patient App</h3>
            <ul className="text-sm text-gray-600 mt-4 space-y-3">
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>AI doctor recommendations</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Pharmacy & lab booking</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Prescription upload & management</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Real-time service tracking</span>
              </li>
            </ul>
          </div>
          
        
          <div className="bg-gradient-to-br from-teal-50 to-white p-6 rounded-3xl border border-teal-100 hover:border-teal-200 hover:shadow-lg transition">
            <div className="text-5xl mb-4">👨⚕️</div>
            <h3 className="text-xl font-bold mt-2">Caregiver App</h3>
            <ul className="text-sm text-gray-600 mt-4 space-y-3">
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>KYC & profile management</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Availability scheduling</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Daily care logs & reports</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Admin approval workflow</span>
              </li>
            </ul>
          </div>
          
      
          <div className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-3xl border border-amber-100 hover:border-amber-200 hover:shadow-lg transition">
            <div className="text-5xl mb-4">🛵</div>
            <h3 className="text-xl font-bold mt-2">Delivery App</h3>
            <ul className="text-sm text-gray-600 mt-4 space-y-3">
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Pharmacy order management</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>GPS route optimization</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Delivery confirmation & POD</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Earnings dashboard</span>
              </li>
            </ul>
          </div>
          
        
          <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-3xl border border-purple-100 hover:border-purple-200 hover:shadow-lg transition">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-bold mt-2">Admin Web Portal</h3>
            <ul className="text-sm text-gray-600 mt-4 space-y-3">
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Role-based access control</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Real-time KPIs & analytics</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Vendor & inventory management</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 mt-1 text-green-500 text-lg">✓</span> 
                <span>Complete audit trails</span>
              </li>
            </ul>
          </div>
        </div>
      </section> */}

       <section
  id="caregivers"
  className="bg-gradient-to-b from-white to-blue-50/30 py-20 md:py-28 overflow-hidden relative scroll-mt-24"
>
  {/* Decorative Elements */}
  <div className="absolute inset-0 z-0">
    <div className="absolute top-40 left-20 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-20"></div>
    <div className="absolute bottom-40 right-20 w-80 h-80 bg-indigo-100 rounded-full blur-3xl opacity-20"></div>
  </div>

  <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">

    {/* HEADER — SAME STYLE */}
    <div className="text-center max-w-3xl mx-auto mb-16">
    

      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
        Meet Our{" "}
        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Trusted Caregivers
        </span>
      </h2>

      <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
        Verified, trained and compassionate professionals dedicated to your loved ones' well-being
      </p>
    </div>

    {/* CLEAN PREMIUM CARDS */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">

      {caregivers.map((c, i) => (
        <div
          key={i}
          className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500"
        >
          {/* IMAGE */}
          <div className="h-80 overflow-hidden">
            <img
              src={c.img}
              alt={c.name}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            />
          </div>

          {/* GRADIENT OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

          {/* INFO PANEL */}
          {/* <div className="absolute bottom-0 w-full p-6">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-white">

              <h3 className="text-lg font-bold">{c.name}</h3>
              <p className="text-blue-200 text-sm mt-1">{c.role}</p>

              <div className="flex justify-between items-center mt-4">

                <div className="flex items-center gap-2 text-sm">
                  <span className="text-yellow-300">⭐</span>
                  <span>{c.rating}</span>
                </div>

                <button
                  onClick={() => openModal(c)}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-1.5 rounded-full text-xs font-semibold transition"
                >
                  View Profile
                </button>

              </div>

            </div>
          </div> */}
          <div className="absolute bottom-0 w-full p-4">
  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-white shadow-lg">

    <h3 className="text-base font-semibold leading-tight">{c.name}</h3>
    <p className="text-blue-200 text-xs mt-0.5">{c.role}</p>

    <div className="flex justify-between items-center mt-3">

      <div className="flex items-center gap-1 text-xs">
        <span className="text-yellow-300 text-sm">⭐</span>
        <span>{c.rating}</span>
      </div>

      <button
        onClick={() => openModal(c)}
        className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full text-[11px] font-medium transition"
      >
        View
      </button>

    </div>

  </div>
</div>

        </div>
      ))}

    </div>

    {/* VIEW ALL BUTTON */}
    <div className="text-center mt-16">
      <button className="inline-flex items-center gap-2 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3.5 rounded-full font-semibold transition shadow-lg">
        View All Caregivers →
      </button>
    </div>

  </div>
</section>


      {/* Profile Modal - With Proper Close Button */}
      {isModalOpen && selectedCaregiver && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={closeModal}
          ></div>

          {/* Modal Container */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full mx-auto transform transition-all animate-fadeIn">
              
              {/* Close Button - Top Right */}
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-white hover:bg-gray-100 rounded-full p-2 shadow-lg transition-all hover:rotate-90 duration-300"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Header - Gradient */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-3xl p-8">
                <div className="flex items-center gap-6">
                  <img 
                    src={selectedCaregiver.img} 
                    alt={selectedCaregiver.name}
                    className="w-28 h-28 rounded-2xl border-4 border-white shadow-xl object-cover"
                  />
                  <div className="text-white">
                    <h3 className="text-2xl font-bold">{selectedCaregiver.name}</h3>
                    <p className="text-blue-100 font-semibold mt-1">{selectedCaregiver.role}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center bg-white/20 px-3 py-1 rounded-full text-sm">
                        <span className="text-yellow-300 mr-1">⭐</span>
                        {selectedCaregiver.rating} ({selectedCaregiver.reviews} reviews)
                      </div>
                      <div className="flex items-center bg-white/20 px-3 py-1 rounded-full text-sm">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                        </svg>
                        {selectedCaregiver.patients}+ Patients
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-8">
                {/* About */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    About
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedCaregiver.about}
                  </p>
                </div>

                {/* Specializations */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Specializations
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCaregiver.specialization.map((spec, idx) => (
                      <span key={idx} className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Languages */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                    Languages
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCaregiver.languages.map((lang, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-8">
                  <button className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 px-6 rounded-xl font-semibold transition transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    Book Appointment
                  </button>
                  <button className="flex-1 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-3 px-6 rounded-xl font-semibold transition transform hover:scale-105 flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    Chat Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>

     
      {/* <section id="pharmacy" className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16 md:py-24 text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="inline-block bg-white/20 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide mb-6">
            ⚡ Powered by OpenAI Integration
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Unified AI Assistant — <span className="block mt-2">Across All Applications</span>
          </h2>
          <p className="max-w-3xl mx-auto text-blue-100 text-lg mb-10">
            From patient recommendations to doctor's decision support, prescription drafting, and chat summaries. Shared AI service built for scale and security.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:border-white/40 transition">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-2">Smart Recommendations</h3>
              <p className="text-blue-100">Personalized doctor and treatment suggestions based on symptoms and history</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:border-white/40 transition">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-bold mb-2">Clinical Documentation</h3>
              <p className="text-blue-100">Automated prescription drafting and medical record summarization</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:border-white/40 transition">
              <div className="text-4xl mb-4">🩺</div>
              <h3 className="text-xl font-bold mb-2">Decision Support</h3>
              <p className="text-blue-100">Evidence-based suggestions for doctors with medical literature references</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-indigo-700 px-8 py-3.5 rounded-full text-lg font-bold shadow-lg hover:bg-gray-100 transition">
              See AI in Action
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3.5 rounded-full text-lg font-bold hover:bg-white/10 transition">
              Technical Documentation
            </button>
          </div>
        </div>
      </section> */}

  <section id="pharmacy" className="relative py-20 md:py-28 text-white overflow-hidden min-h-[80vh]">

  {/* BACKGROUND VIDEO */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-contain"
  >
    <source src="/videos/atiko_aivideo.mp4" type="video/mp4" />
  </video>

  {/* CONTENT - Video ke UPER */}
  <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">

    {/* HEADING */}
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight">
      Unified AI Assistant
   
    </h2>

    {/* DESCRIPTION */}
  

    {/* FEATURE CARDS */}
    <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto mb-20">

      {/* CARD 1 */}
      <div className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-3xl p-10">
        <div className="text-5xl mb-6">🤖</div>
        <h3 className="text-2xl font-bold mb-4">Smart Recommendations</h3>
        <p className="text-gray-200">
          AI analyzes symptoms, history, and patterns to recommend the best doctors and treatments instantly.
        </p>
      </div>

      {/* CARD 2 */}
      <div className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-3xl p-10">
        <div className="text-5xl mb-6">📋</div>
        <h3 className="text-2xl font-bold mb-4">Clinical Documentation</h3>
        <p className="text-gray-200">
          Automatically generate prescriptions, visit summaries, and structured medical records.
        </p>
      </div>

      {/* CARD 3 */}
      <div className="bg-black/40 backdrop-blur-sm border border-white/20 rounded-3xl p-10">
        <div className="text-5xl mb-6">🩺</div>
        <h3 className="text-2xl font-bold mb-4">Decision Support</h3>
        <p className="text-gray-200">
          Evidence-based suggestions powered by global medical literature.
        </p>
      </div>

    </div>

    {/* CTA BUTTONS */}
    <div className="flex flex-wrap justify-center gap-6">
      <button className="bg-white text-indigo-700 px-10 py-4 rounded-full font-bold shadow-lg">
        See AI in Action →
      </button>
      <button className="border-2 border-white px-10 py-4 rounded-full font-bold bg-black/30">
        Technical Docs
      </button>
    </div>

  </div>
</section>


  
      {/* <section id="contact" className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
          <div className="grid md:grid-cols-2">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 md:p-12 flex items-center justify-center">
              <div className="text-white max-w-md">
                <h2 className="text-3xl font-bold mb-4">Ready to Experience Better Healthcare?</h2>
                <p className="text-blue-100 text-lg mb-6">
                  Join thousands of satisfied users who trust Atiko SuperCare for their healthcare needs.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✅</span>
                    <span>Free consultation for first-time users</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✅</span>
                    <span>24/7 customer support</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✅</span>
                    <span>Secure & confidential</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Get Started Today</h3>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <select 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option>Service Interested In</option>
                    <option>Doctor Consultation</option>
                    <option>Home Care Services</option>
                    <option>Pharmacy Delivery</option>
                    <option>Lab Tests</option>
                  </select>
                </div>
                <textarea 
                  placeholder="How can we help you?" 
                  rows="3" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
                <div className="flex items-start">
                  <input 
                    type="checkbox" 
                    id="consent" 
                    className="mt-1 mr-2 h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="consent" className="text-sm text-gray-600">
                    I agree to receive communications from Atiko SuperCare and understand that I can unsubscribe at any time. 
                    <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
                  </label>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold py-3.5 rounded-xl text-lg shadow-md hover:shadow-lg transition transform hover:scale-[1.02]"
                >
                  Schedule Free Consultation
                </button>
              </form>
              <p className="text-center text-sm text-gray-500 mt-4">
                Or call us directly: <a href="tel:+919876543210" className="text-blue-600 hover:underline font-medium">+91 98765 43210</a>
              </p>
            </div>
          </div>
        </div>
      </section> */}
  <section id="contact" className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">

  {/* Soft Background Glow */}
  <div className="absolute top-20 left-20 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
  <div className="absolute bottom-10 right-20 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-40"></div>

  <div className="relative max-w-7xl mx-auto px-6">

    {/* HEADER */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
        Let’s Talk About Your
        <span className="block text-blue-600 mt-2">Healthcare Needs</span>
      </h2>

      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Connect with our healthcare experts and get personalized guidance within minutes.
      </p>
    </div>

    {/* MAIN GRID */}
    <div className="grid lg:grid-cols-2 gap-14 items-center">

      {/* LEFT INFO */}
      <div>

        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Why Choose Atiko SuperCare?
        </h3>

        <div className="space-y-6">

          {[
            "Free first consultation with experts",
            "24/7 AI + human support available",
            "100% secure and confidential data",
            "Trusted by thousands of patients"
          ].map((text, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">
                ✓
              </div>
              <p className="text-gray-700">{text}</p>
            </div>
          ))}

        </div>

        {/* Contact Card */}
        <div className="mt-10 p-6 bg-white shadow-xl rounded-2xl border border-gray-100">
          <p className="text-sm text-gray-500 mb-2">Need immediate help?</p>
          <p className="text-xl font-bold text-gray-900">+91 98765 43210</p>
        </div>

      </div>

      {/* RIGHT FORM */}
      <div className="bg-white shadow-2xl rounded-3xl p-10 border border-gray-100">

        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Book Free Consultation
        </h3>

        <form className="space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500"
          />

          <select className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500">
            <option>Select Service</option>
            <option>Doctor Consultation</option>
            <option>Home Care</option>
            <option>Pharmacy Delivery</option>
            <option>Lab Tests</option>
          </select>

          <textarea
            rows="4"
            placeholder="Tell us about your needs..."
            className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold py-4 rounded-xl text-lg shadow-lg hover:scale-105 transition"
          >
            Get Free Consultation →
          </button>

        </form>

      </div>

    </div>

  </div>
</section>


      {/* Footer */}
      {/* <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <span className="text-xl font-bold">
                  Atiko <span className="text-blue-400">SuperCare</span>
                </span>
              </div>
              <p className="text-gray-400 mb-4">
                Complete home-care ecosystem with AI-powered assistance for patients, doctors, and caregivers.
              </p>
              <div className="flex space-x-4">
                {[{icon: "📱", link: "#"}, {icon: "📘", link: "#"}, {icon: "🐦", link: "#"}, {icon: "💼", link: "#"}].map((social, i) => (
                  <a 
                    key={i} 
                    href={social.link} 
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition"
                  >
                    <span className="text-xl">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
            
            <div className="md:col-span-1">
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.target}>
                    <a 
                      href={`#${item.target}`} 
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.target);
                      }}
                      className="text-gray-400 hover:text-white transition flex items-center"
                    >
                      <span className="mr-2">•</span> {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="md:col-span-1">
              <h3 className="text-lg font-bold mb-4">Services</h3>
              <ul className="space-y-2">
                {serviceCategories.map((service, i) => (
                  <li key={i}>
                    <a href="#" className="text-gray-400 hover:text-white transition flex items-center">
                      <span className="mr-2 text-lg">{service.icon}</span> {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="md:col-span-1">
              <h3 className="text-lg font-bold mb-4">Contact Us</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start">
                  <span className="mr-3 mt-1">📍</span>
                  <span>123 Healthcare Avenue, Mumbai, Maharashtra 400001</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">📞</span>
                  <a href="tel:+919876543210" className="hover:text-white transition">+91 98765 43210</a>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✉️</span>
                  <a href="mailto:support@atikosupercare.com" className="hover:text-white transition">support@atikosupercare.com</a>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">⏰</span>
                  <span>24/7 Support Available</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 text-center md:text-left mb-4 md:mb-0">
              © {new Date().getFullYear()} Atiko SuperCare. All rights reserved. Home-Care Services Application.
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Careers</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Sitemap</a>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-xs">
            Documents for SuperCare Home-Care Services — Scope of Work compliant. AI assistive tool, not diagnostic authority. 
            Consult qualified medical professionals for health decisions.
          </div>
        </div>
      </footer> */}

      <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
  <div className="max-w-7xl mx-auto px-6">

    <div className="grid md:grid-cols-4 gap-12">

      {/* BRAND */}
      <div>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xl"><img src="/images/atiko-logo.png" alt="" /></span>
          </div>
          <h2 className="text-xl font-bold text-white">
            Atiko <span className="text-blue-400">SuperCare</span>
          </h2>
        </div>

        <p className="text-slate-400 leading-relaxed mb-6">
          Complete AI-powered home-care ecosystem connecting patients,
          doctors and caregivers seamlessly.
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex gap-4">

          {/* Facebook */}
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-blue-600 transition cursor-pointer">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.8v-2.9h2.8V9.6c0-2.8 1.7-4.3 4.2-4.3 1.2 0 2.4.2 2.4.2v2.6h-1.4c-1.4 0-1.8.9-1.8 1.8v2.1h3l-.5 2.9h-2.5v7A10 10 0 0022 12z"/>
            </svg>
          </div>

          {/* Twitter */}
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-blue-600 transition cursor-pointer">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 5.9c-.8.4-1.6.6-2.5.7a4.4 4.4 0 001.9-2.4c-.8.5-1.8.9-2.8 1.1A4.4 4.4 0 0015.5 4c-2.4 0-4.4 2-4.4 4.4 0 .3 0 .7.1 1A12.5 12.5 0 013 4.7a4.4 4.4 0 001.4 5.9c-.7 0-1.3-.2-1.9-.5 0 2.1 1.5 3.8 3.5 4.2-.4.1-.9.2-1.3.2-.3 0-.6 0-.9-.1.6 1.9 2.4 3.3 4.5 3.3A8.9 8.9 0 012 19.5a12.5 12.5 0 006.8 2"/>
            </svg>
          </div>

          {/* LinkedIn */}
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-blue-600 transition cursor-pointer">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.98 3.5C4.98 4.9 3.9 6 2.5 6S0 4.9 0 3.5 1.1 1 2.5 1 4.98 2.1 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.8-2.2 3.7-2.2 4 0 4.7 2.6 4.7 6V24h-4v-7.5c0-1.8 0-4-2.5-4s-2.9 2-2.9 3.9V24h-4V8z"/>
            </svg>
          </div>

        </div>
      </div>

      {/* QUICK LINKS */}
      <div>
        <h3 className="text-white font-semibold mb-5">Quick Links</h3>
        <ul className="space-y-3">
          {navItems.map(item => (
            <li key={item.target}>
              <a href={`#${item.target}`} className="hover:text-white transition">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* SERVICES */}
      <div>
        <h3 className="text-white font-semibold mb-5">Services</h3>
        <ul className="space-y-3">
          {serviceCategories.map((s,i)=>(
            <li key={i} className="hover:text-white transition">
              {s.name}
            </li>
          ))}
        </ul>
      </div>

      {/* CONTACT */}
      <div>
        <h3 className="text-white font-semibold mb-5">Contact</h3>

        <div className="space-y-4 text-slate-400">

          <div className="flex gap-3 items-center">
            📍 Mumbai, Maharashtra
          </div>

          <div className="flex gap-3 items-center">
            📞 +91 98765 43210
          </div>

          <div className="flex gap-3 items-center">
            ✉️ support@atikosupercare.com
          </div>

        </div>
      </div>

    </div>

    {/* BOTTOM */}
    <div className="border-t border-slate-800 mt-14 pt-6 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} Atiko SuperCare. All rights reserved.
    </div>

  </div>
</footer>

      
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 bg-blue-600 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition z-50"
        aria-label="Back to top"
      >
        ↑
      </button>
    </div>
  );
};

export default AtikoSuperCare;