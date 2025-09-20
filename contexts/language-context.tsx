"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "hi" | "ta" | "te" | "bn" | "mr"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    home: "Home",
    report: "Report Hazard",
    alerts: "Current Alerts",
    oceanLife: "Ocean Life",
    about: "About",
    login: "Login",
    register: "Register",
    emergency: "Emergency Contact",
    profile: "Profile",
    map: "Live Map",

    // Hero Section
    heroTagline: "Marine hazard reporting and monitoring for the safety of India's coastal areas",
    heroTitle: "Protecting India's Coastal Communities",
    heroSubtitle: "Advanced ocean hazard monitoring and early warning system for safer coastal living",
    reportHazardBtn: "Report Hazard",
    viewAlertsBtn: "View Current Alerts",

    // Report Page
    reportHazard: "Report Ocean Hazard",
    reportHazardDesc: "Help protect India's coastal communities by reporting marine hazards and safety concerns",
    hazardDetails: "Hazard Details",
    provideDetails: "Please provide as much detail as possible to help our response team",
    hazardType: "Type of Hazard",
    selectHazardType: "Select hazard type",
    ripCurrent: "Rip Current",
    dangerousWaves: "Dangerous Waves",
    marineDebris: "Marine Debris",
    oilSpill: "Oil Spill",
    toxicAlgae: "Toxic Algae Bloom",
    extremeWeather: "Extreme Weather",
    other: "Other",
    location: "Location",
    enterLocation: "Enter specific location",
    state: "Coastal State",
    selectState: "Select state",
    severity: "Severity Level",
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
    description: "Description",
    describeHazard: "Describe the hazard in detail...",
    coordinates: "GPS Coordinates (Optional)",
    enterCoordinates: "e.g., 19.0760, 72.8777",
    contactInfo: "Contact Information",
    enterContact: "Phone number or email for follow-up",
    images: "Images (Optional)",
    uploadImages: "Upload photos of the hazard",
    chooseFiles: "Choose Files",
    filesSelected: "files selected",
    submitReport: "Submit Hazard Report",
    submitting: "Submitting Report...",
    reportSubmitted: "Report Submitted!",
    reportSubmittedDesc: "Thank you for helping keep our oceans safe",
    reportProcessing: "Your report is being processed and will be reviewed by our marine safety team.",
    goToDashboard: "Go to Dashboard",

    // Registration
    joinNavik: "Join Navik",
    createAccount: "Create your account to start reporting ocean hazards",
    fullName: "Full Name",
    emailAddress: "Email Address",
    mobileNumber: "Mobile Number",
    selectState: "Select State",
    selectDivision: "Select Division",
    password: "Password",
    createAccountBtn: "Create Account",
    alreadyHaveAccount: "Already have an account?",
    signInHere: "Sign in here",

    // Role Selection
    selectRole: "Select Your Role",
    roleDescription: "Choose your role to customize your Navik experience",
    citizen: "Citizen",
    citizenDesc: "Report hazards and receive alerts in your area",
    official: "Government Official",
    officialDesc: "Manage alerts and coordinate emergency responses",
    analyst: "Data Analyst",
    analystDesc: "Analyze patterns and generate insights from hazard data",
    continueBtn: "Continue",

    // About page translations
    aboutDescription:
      "Your trusted guardian protecting coastal communities through real-time ocean hazard reporting and monitoring across India's vast coastline.",
    ourMission: "Our Mission",
    missionDescription:
      "To provide real-time ocean hazard monitoring and early warning systems that protect India's coastal communities through advanced technology and community participation.",
    ourVision: "Our Vision",
    visionDescription:
      "A safer future where every coastal community in India is protected by comprehensive ocean hazard awareness and rapid response systems.",
    keyFeatures: "Key Features",
    communityDriven: "Community Driven",
    communityDescription: "Powered by local communities reporting and sharing critical safety information",
    expertAnalysis: "Expert Analysis",
    analysisDescription: "Professional analysis and verification of all reported hazards and conditions",
    safetyFirst: "Safety First",
    safetyDescription: "Prioritizing the safety and well-being of all coastal communities",
    ourImpact: "Our Impact",
    usersProtected: "Users Protected",
    hazardsReported: "Hazards Reported",
    monitoring: "Monitoring",
    coastalStates: "Coastal States",

    // Footer translations
    footerDescription:
      "Your trusted guardian protecting coastal communities through real-time ocean hazard reporting and monitoring. Together, we can make our beaches safer for everyone.",
    quickLinks: "Quick Links",
    reportHazard: "Report Hazard",
    currentAlerts: "Current Alerts",
    resources: "Resources",
    safetyGuidelines: "Safety Guidelines",
    emergencyContacts: "Emergency Contacts",
    weatherUpdates: "Weather Updates",
    beachConditions: "Beach Conditions",
    allRightsReserved: "All rights reserved",
    protectingCommunities: "Protecting coastal communities through technology",
    coastalSafety: "Coastal Safety Division",

    // States and Divisions
    states: {
      "andhra-pradesh": "Andhra Pradesh",
      goa: "Goa",
      gujarat: "Gujarat",
      karnataka: "Karnataka",
      kerala: "Kerala",
      maharashtra: "Maharashtra",
      odisha: "Odisha",
      "tamil-nadu": "Tamil Nadu",
      "west-bengal": "West Bengal",
    },
  },
  hi: {
    // Navigation
    home: "होम",
    report: "खतरा रिपोर्ट करें",
    alerts: "वर्तमान अलर्ट",
    oceanLife: "समुद्री जीवन",
    about: "के बारे में",
    login: "लॉगिन",
    register: "रजिस्टर",
    emergency: "आपातकालीन संपर्क",
    profile: "प्रोफाइल",
    map: "लाइव मैप",

    // Hero Section
    heroTagline: "भारत के तटीय क्षेत्रों की सुरक्षा के लिए समुद्री खतरों की रिपोर्टिंग और निगरानी",
    heroTitle: "भारत के तटीय समुदायों की सुरक्षा",
    heroSubtitle: "सुरक्षित तटीय जीवन के लिए उन्नत समुद्री खतरा निगरानी और प्रारंभिक चेतावनी प्रणाली",
    reportHazardBtn: "खतरा रिपोर्ट करें",
    viewAlertsBtn: "वर्तमान अलर्ट देखें",

    // Report Page
    reportHazard: "समुद्री खतरा रिपोर्ट करें",
    reportHazardDesc: "समुद्री खतरों और सुरक्षा चिंताओं की रिपोर्ट करके भारत के तटीय समुदायों की सुरक्षा में मदद करें",
    hazardDetails: "खतरे का विवरण",
    provideDetails: "कृपया हमारी प्रतिक्रिया टीम की मदद के लिए यथासंभव विस्तार से जानकारी प्रदान करें",
    hazardType: "खतरे का प्रकार",
    selectHazardType: "खतरे का प्रकार चुनें",
    ripCurrent: "रिप करंट",
    dangerousWaves: "खतरनाक लहरें",
    marineDebris: "समुद्री मलबा",
    oilSpill: "तेल रिसाव",
    toxicAlgae: "विषाक्त शैवाल",
    extremeWeather: "चरम मौसम",
    other: "अन्य",
    location: "स्थान",
    enterLocation: "विशिष्ट स्थान दर्ज करें",
    state: "तटीय राज्य",
    selectState: "राज्य चुनें",
    severity: "गंभीरता स्तर",
    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    critical: "गंभीर",
    description: "विवरण",
    describeHazard: "खतरे का विस्तार से वर्णन करें...",
    coordinates: "GPS निर्देशांक (वैकल्पिक)",
    enterCoordinates: "उदा., 19.0760, 72.8777",
    contactInfo: "संपर्क जानकारी",
    enterContact: "फॉलो-अप के लिए फोन नंबर या ईमेल",
    images: "चित्र (वैकल्पिक)",
    uploadImages: "खतरे की तस्वीरें अपलोड करें",
    chooseFiles: "फाइलें चुनें",
    filesSelected: "फाइलें चुनी गईं",
    submitReport: "खतरा रिपोर्ट जमा करें",
    submitting: "रिपोर्ट जमा की जा रही है...",
    reportSubmitted: "रिपोर्ट जमा की गई!",
    reportSubmittedDesc: "हमारे समुद्रों को सुरक्षित रखने में मदद करने के लिए धन्यवाद",
    reportProcessing: "आपकी रिपोर्ट संसाधित की जा रही है और हमारी समुद्री सुरक्षा टीम द्वारा समीक्षा की जाएगी।",
    goToDashboard: "डैशबोर्ड पर जाएं",

    // Registration
    joinNavik: "नाविक में शामिल हों",
    createAccount: "समुद्री खतरों की रिपोर्ट करना शुरू करने के लिए अपना खाता बनाएं",
    fullName: "पूरा नाम",
    emailAddress: "ईमेल पता",
    mobileNumber: "मोबाइल नंबर",
    selectState: "राज्य चुनें",
    selectDivision: "विभाग चुनें",
    password: "पासवर्ड",
    createAccountBtn: "खाता बनाएं",
    alreadyHaveAccount: "क्या आपका पहले से खाता है?",
    signInHere: "यहाँ साइन इन करें",

    // Role Selection
    selectRole: "अपनी भूमिका चुनें",
    roleDescription: "अपने नाविक अनुभव को अनुकूलित करने के लिए अपनी भूमिका चुनें",
    citizen: "नागरिक",
    citizenDesc: "अपने क्षेत्र में खतरों की रिपोर्ट करें और अलर्ट प्राप्त करें",
    official: "सरकारी अधिकारी",
    officialDesc: "अलर्ट प्रबंधित करें और आपातकालीन प्रतिक्रियाओं का समन्वय करें",
    analyst: "डेटा विश्लेषक",
    analystDesc: "पैटर्न का विश्लेषण करें और खतरा डेटा से अंतर्दृष्टि उत्पन्न करें",
    continueBtn: "जारी रखें",

    // About page translations
    aboutDescription:
      "भारत की विशाल तटरेखा पर वास्तविक समय समुद्री खतरा रिपोर्टिंग और निगरानी के माध्यम से तटीय समुदायों की सुरक्षा करने वाला आपका विश्वसनीय संरक्षक।",
    ourMission: "हमारा मिशन",
    missionDescription:
      "उन्नत तकनीक और सामुदायिक भागीदारी के माध्यम से भारत के तटीय समुदायों की सुरक्षा करने वाली वास्तविक समय समुद्री खतरा निगरानी और प्रारंभिक चेतावनी प्रणाली प्रदान करना।",
    ourVision: "हमारा दृष्टिकोण",
    visionDescription:
      "एक सुरक्षित भविष्य जहाँ भारत का हर तटीय समुदाय व्यापक समुद्री खतरा जागरूकता और तीव्र प्रतिक्रिया प्रणालियों द्वारा सुरक्षित है।",
    keyFeatures: "मुख्य विशेषताएं",
    communityDriven: "समुदाय संचालित",
    communityDescription: "महत्वपूर्ण सुरक्षा जानकारी रिपोर्ट करने और साझा करने वाले स्थानीय समुदायों द्वारा संचालित",
    expertAnalysis: "विशेषज्ञ विश्लेषण",
    analysisDescription: "सभी रिपोर्ट किए गए खतरों और स्थितियों का पेशेवर विश्लेषण और सत्यापन",
    safetyFirst: "सुरक्षा पहले",
    safetyDescription: "सभी तटीय समुदायों की सुरक्षा और कल्याण को प्राथमिकता देना",
    ourImpact: "हमारा प्रभाव",
    usersProtected: "सुरक्षित उपयोगकर्ता",
    hazardsReported: "रिपोर्ट किए गए खतरे",
    monitoring: "निगरानी",
    coastalStates: "तटीय राज्य",

    // Footer translations
    footerDescription:
      "वास्तविक समय समुद्री खतरा रिपोर्टिंग और निगरानी के माध्यम से तटीय समुदायों की सुरक्षा करने वाला आपका विश्वसनीय संरक्षक। मिलकर, हम अपने समुद्र तटों को सभी के लिए सुरक्षित बना सकते हैं।",
    quickLinks: "त्वरित लिंक",
    reportHazard: "खतरा रिपोर्ट करें",
    currentAlerts: "वर्तमान अलर्ट",
    resources: "संसाधन",
    safetyGuidelines: "सुरक्षा दिशानिर्देश",
    emergencyContacts: "आपातकालीन संपर्क",
    weatherUpdates: "मौसम अपडेट",
    beachConditions: "समुद्र तट की स्थिति",
    allRightsReserved: "सभी अधिकार सुरक्षित",
    protectingCommunities: "तकनीक के माध्यम से तटीय समुदायों की सुरक्षा",
    coastalSafety: "तटीय सुरक्षा विभाग",

    // States
    states: {
      "andhra-pradesh": "Andhra Pradesh",
      goa: "Goa",
      gujarat: "Gujarat",
      karnataka: "Karnataka",
      kerala: "Kerala",
      maharashtra: "Maharashtra",
      odisha: "Odisha",
      "tamil-nadu": "Tamil Nadu",
      "west-bengal": "West Bengal",
    },
  },
  hi: {
    // Navigation
    home: "होम",
    report: "खतरा रिपोर्ट करें",
    alerts: "वर्तमान अलर्ट",
    oceanLife: "समुद्री जीवन",
    about: "के बारे में",
    login: "लॉगिन",
    register: "रजिस्टर",
    emergency: "आपातकालीन संपर्क",
    profile: "प्रोफाइल",
    map: "लाइव मैप",

    // Hero Section
    heroTagline: "भारत के तटीय क्षेत्रों की सुरक्षा के लिए समुद्री खतरों की रिपोर्टिंग और निगरानी",
    heroTitle: "भारत के तटीय समुदायों की सुरक्षा",
    heroSubtitle: "सुरक्षित तटीय जीवन के लिए उन्नत समुद्री खतरा निगरानी और प्रारंभिक चेतावनी प्रणाली",
    reportHazardBtn: "खतरा रिपोर्ट करें",
    viewAlertsBtn: "वर्तमान अलर्ट देखें",

    // Report Page
    reportHazard: "समुद्री खतरा रिपोर्ट करें",
    reportHazardDesc: "समुद्री खतरों और सुरक्षा चिंताओं की रिपोर्ट करके भारत के तटीय समुदायों की सुरक्षा में मदद करें",
    hazardDetails: "खतरे का विवरण",
    provideDetails: "कृपया हमारी प्रतिक्रिया टीम की मदद के लिए यथासंभव विस्तार से जानकारी प्रदान करें",
    hazardType: "खतरे का प्रकार",
    selectHazardType: "खतरे का प्रकार चुनें",
    ripCurrent: "रिप करंट",
    dangerousWaves: "खतरनाक लहरें",
    marineDebris: "समुद्री मलबा",
    oilSpill: "तेल रिसाव",
    toxicAlgae: "विषाक्त शैवाल",
    extremeWeather: "चरम मौसम",
    other: "अन्य",
    location: "स्थान",
    enterLocation: "विशिष्ट स्थान दर्ज करें",
    state: "तटीय राज्य",
    selectState: "राज्य चुनें",
    severity: "गंभीरता स्तर",
    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    critical: "गंभीर",
    description: "विवरण",
    describeHazard: "खतरे का विस्तार से वर्णन करें...",
    coordinates: "GPS निर्देशांक (वैकल्पिक)",
    enterCoordinates: "उदा., 19.0760, 72.8777",
    contactInfo: "संपर्क जानकारी",
    enterContact: "फॉलो-अप के लिए फोन नंबर या ईमेल",
    images: "चित्र (वैकल्पिक)",
    uploadImages: "खतरे की तस्वीरें अपलोड करें",
    chooseFiles: "फाइलें चुनें",
    filesSelected: "फाइलें चुनी गईं",
    submitReport: "खतरा रिपोर्ट जमा करें",
    submitting: "रिपोर्ट जमा की जा रही है...",
    reportSubmitted: "रिपोर्ट जमा की गई!",
    reportSubmittedDesc: "हमारे समुद्रों को सुरक्षित रखने में मदद करने के लिए धन्यवाद",
    reportProcessing: "आपकी रिपोर्ट संसाधित की जा रही है और हमारी समुद्री सुरक्षा टीम द्वारा समीक्षा की जाएगी।",
    goToDashboard: "डैशबोर्ड पर जाएं",

    // Registration
    joinNavik: "नाविक में शामिल हों",
    createAccount: "समुद्री खतरों की रिपोर्ट करना शुरू करने के लिए अपना खाता बनाएं",
    fullName: "पूरा नाम",
    emailAddress: "ईमेल पता",
    mobileNumber: "मोबाइल नंबर",
    selectState: "राज्य चुनें",
    selectDivision: "विभाग चुनें",
    password: "पासवर्ड",
    createAccountBtn: "खाता बनाएं",
    alreadyHaveAccount: "क्या आपका पहले से खाता है?",
    signInHere: "यहाँ साइन इन करें",

    // Role Selection
    selectRole: "अपनी भूमिका चुनें",
    roleDescription: "अपने नाविक अनुभव को अनुकूलित करने के लिए अपनी भूमिका चुनें",
    citizen: "नागरिक",
    citizenDesc: "अपने क्षेत्र में खतरों की रिपोर्ट करें और अलर्ट प्राप्त करें",
    official: "सरकारी अधिकारी",
    officialDesc: "अलर्ट प्रबंधित करें और आपातकालीन प्रतिक्रियाओं का समन्वय करें",
    analyst: "डेटा विश्लेषक",
    analystDesc: "पैटर्न का विश्लेषण करें और खतरा डेटा से अंतर्दृष्टि उत्पन्न करें",
    continueBtn: "जारी रखें",

    // About page translations
    aboutDescription:
      "भारत की विशाल तटरेखा पर वास्तविक समय समुद्री खतरा रिपोर्टिंग और निगरानी के माध्यम से तटीय समुदायों की सुरक्षा करने वाला आपका विश्वसनीय संरक्षक।",
    ourMission: "हमारा मिशन",
    missionDescription:
      "उन्नत तकनीक और सामुदायिक भागीदारी के माध्यम से भारत के तटीय समुदायों की सुरक्षा करने वाली वास्तविक समय समुद्री खतरा निगरानी और प्रारंभिक चेतावनी प्रणाली प्रदान करना।",
    ourVision: "हमारा दृष्टिकोण",
    visionDescription:
      "एक सुरक्षित भविष्य जहाँ भारत का हर तटीय समुदाय व्यापक समुद्री खतरा जागरूकता और तीव्र प्रतिक्रिया प्रणालियों द्वारा सुरक्षित है।",
    keyFeatures: "मुख्य विशेषताएं",
    communityDriven: "समुदाय संचालित",
    communityDescription: "महत्वपूर्ण सुरक्षा जानकारी रिपोर्ट करने और साझा करने वाले स्थानीय समुदायों द्वारा संचालित",
    expertAnalysis: "विशेषज्ञ विश्लेषण",
    analysisDescription: "सभी रिपोर्ट किए गए खतरों और स्थितियों का पेशेवर विश्लेषण और सत्यापन",
    safetyFirst: "सुरक्षा पहले",
    safetyDescription: "सभी तटीय समुदायों की सुरक्षा और कल्याण को प्राथमिकता देना",
    ourImpact: "हमारा प्रभाव",
    usersProtected: "सुरक्षित उपयोगकर्ता",
    hazardsReported: "रिपोर्ट किए गए खतरे",
    monitoring: "निगरानी",
    coastalStates: "तटीय राज्य",

    // Footer translations
    footerDescription:
      "वास्तविक समय समुद्री खतरा रिपोर्टिंग और निगरानी के माध्यम से तटीय समुदायों की सुरक्षा करने वाला आपका विश्वसनीय संरक्षक। मिलकर, हम अपने समुद्र तटों को सभी के लिए सुरक्षित बना सकते हैं।",
    quickLinks: "त्वरित लिंक",
    reportHazard: "खतरा रिपोर्ट करें",
    currentAlerts: "वर्तमान अलर्ट",
    resources: "संसाधन",
    safetyGuidelines: "सुरक्षा दिशानिर्देश",
    emergencyContacts: "आपातकालीन संपर्क",
    weatherUpdates: "मौसम अपडेट",
    beachConditions: "समुद्र तट की स्थिति",
    allRightsReserved: "सभी अधिकार सुरक्षित",
    protectingCommunities: "तकनीक के माध्यम से तटीय समुदायों की सुरक्षा",
    coastalSafety: "तटीय सुरक्षा विभाग",

    // States
    states: {
      "andhra-pradesh": "आंध्र प्रदेश",
      goa: "गोवा",
      gujarat: "गुजरात",
      karnataka: "कर्नाटक",
      kerala: "केरल",
      maharashtra: "महाराष्ट्र",
      odisha: "ओडिशा",
      "tamil-nadu": "तमिल नाडु",
      "west-bengal": "पश्चिम बंगाल",
    },
  },
  ta: {
    // Tamil translations would go here
    home: "முகப்பு",
    about: "பற்றி",
    map: "நேரடி வரைபடம்",
    heroTagline: "இந்தியாவின் கடலோர பகுதிகளின் பாதுகாப்பிற்காக கடல் அபாய அறிக்கை மற்றும் கண்காணிப்பு",
    reportHazard: "அபாயத்தை புகாரளிக்கவும்",
    oceanLife: "கடல் வாழ்க்கை",
    emergency: "அவசரகால தொடர்பு",
    // ... other translations
  },
  te: {
    // Telugu translations would go here
    home: "హోమ్",
    about: "గురించి",
    map: "లైవ్ మ్యాప్",
    heroTagline: "భారతదేశ తీర ప్రాంతాల భద్రత కోసం సముద్ర ప్రమాదాల రిపోర్టింగ్ మరియు పర్యవేక్షణ",
    reportHazard: "ప్రమాదాన్ని నివేదించండి",
    oceanLife: "సముద్ర జీవితం",
    emergency: "అత్యవసర సంప్రదింపులు",
    // ... other translations
  },
  bn: {
    // Bengali translations would go here
    home: "হোম",
    about: "সম্পর্কে",
    map: "লাইভ ম্যাপ",
    heroTagline: "ভারতের উপকূলীয় অঞ্চলের নিরাপত্তার জন্য সামুদ্রিক বিপদ রিপোর্টিং এবং পর্যবেক্ষণ",
    reportHazard: "বিপদ রিপোর্ট করুন",
    oceanLife: "সমুদ্র জীবন",
    emergency: "জরুরি যোগাযোগ",
    // ... other translations
  },
  mr: {
    // Marathi translations would go here
    home: "मुख्यपृष्ठ",
    about: "बद्दल",
    map: "लाइव्ह नकाशा",
    heroTagline: "भारताच्या किनारी भागांच्या सुरक्षिततेसाठी सागरी धोक्यांची अहवाल आणि देखरेख",
    reportHazard: "धोका नोंदवा",
    oceanLife: "सागरी जीवन",
    emergency: "आपत्कालीन संपर्क",
    // ... other translations
  },
}

const statesDivisions = {
  "andhra-pradesh": [
    "Visakhapatnam",
    "Vijayawada",
    "Guntur",
    "Nellore",
    "Kurnool",
    "Rajahmundry",
    "Tirupati",
    "Kadapa",
    "Anantapur",
    "Eluru",
    "Ongole",
    "Chittoor",
    "Machilipatnam",
  ],
  goa: ["North Goa", "South Goa"],
  gujarat: [
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Bhavnagar",
    "Jamnagar",
    "Junagadh",
    "Gandhinagar",
    "Anand",
    "Navsari",
    "Morbi",
    "Nadiad",
    "Surendranagar",
  ],
  karnataka: [
    "Bengaluru Urban",
    "Mysuru",
    "Hubli-Dharwad",
    "Mangaluru",
    "Belagavi",
    "Kalaburagi",
    "Davanagere",
    "Ballari",
    "Vijayapura",
    "Shivamogga",
    "Tumakuru",
    "Raichur",
    "Bidar",
  ],
  kerala: [
    "Thiruvananthapuram",
    "Kochi",
    "Kozhikode",
    "Kollam",
    "Thrissur",
    "Alappuzha",
    "Kottayam",
    "Palakkad",
    "Kannur",
    "Kasaragod",
    "Pathanamthitta",
    "Idukki",
    "Wayanad",
    "Malappuram",
  ],
  maharashtra: [
    "Mumbai City",
    "Mumbai Suburban",
    "Pune",
    "Nagpur",
    "Thane",
    "Nashik",
    "Aurangabad",
    "Solapur",
    "Amravati",
    "Nanded",
    "Kolhapur",
    "Akola",
    "Latur",
    "Dhule",
    "Ahmednagar",
  ],
  odisha: [
    "Bhubaneswar",
    "Cuttack",
    "Berhampur",
    "Sambalpur",
    "Rourkela",
    "Balasore",
    "Baripada",
    "Bhadrak",
    "Brahmapur",
    "Jeypore",
    "Jharsuguda",
    "Kendrapara",
    "Koraput",
    "Paradip",
  ],
  "tamil-nadu": [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Tiruchirappalli",
    "Salem",
    "Tirunelveli",
    "Tiruppur",
    "Vellore",
    "Erode",
    "Thoothukkudi",
    "Dindigul",
    "Thanjavur",
    "Ranipet",
    "Sivakasi",
  ],
  "west-bengal": [
    "Kolkata",
    "Howrah",
    "Durgapur",
    "Asansol",
    "Siliguri",
    "Malda",
    "Baharampur",
    "Habra",
    "Kharagpur",
    "Shantipur",
    "Dankuni",
    "Dhulian",
    "Ranaghat",
    "Haldia",
  ],
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("navik-language") as Language
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("navik-language", lang)
  }

  const t = (key: string): string => {
    const keys = key.split(".")
    let value: any = translations[language] || translations.en

    for (const k of keys) {
      value = value?.[k]
    }

    return value || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

export { statesDivisions }
