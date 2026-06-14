const products = [
    // ==========================================
    // 📱 PHONE WALLPAPERS (1 se 20)
    // ==========================================
    { id: 1, name: "Aesthetic Phone Vibes 1", category: "phone", price: 99, image: "images/phone1.jpeg" },
    { id: 2, name: "Aesthetic Phone Vibes 2", category: "phone", price: 99, image: "images/phone2.jpeg" },
    { id: 3, name: "Aesthetic Phone Vibes 3", category: "phone", price: 149, image: "images/phone3.jpeg" },
    { id: 4, name: "Aesthetic Phone Vibes 4", category: "phone", price: 99, image: "images/phone4.jpeg" },
    { id: 5, name: "Aesthetic Phone Vibes 5", category: "phone", price: 149, image: "images/phone5.jpeg" },
    { id: 6, name: "Aesthetic Phone Vibes 6", category: "phone", price: 99, image: "images/phone6.jpeg" },
    { id: 7, name: "Aesthetic Phone Vibes 7", category: "phone", price: 99, image: "images/phone7.jpeg" },
    { id: 8, name: "Aesthetic Phone Vibes 8", category: "phone", price: 149, image: "images/phone8.jpeg" },
    { id: 9, name: "Aesthetic Phone Vibes 9", category: "phone", price: 99, image: "images/phone9.jpeg" },
    { id: 10, name: "Aesthetic Phone Vibes 10", category: "phone", price: 149, image: "images/phone10.jpeg" },
    { id: 11, name: "Aesthetic Phone Vibes 11", category: "phone", price: 99, image: "images/phone11.jpeg" },
    { id: 12, name: "Aesthetic Phone Vibes 12", category: "phone", price: 99, image: "images/phone12.jpeg" },
    { id: 13, name: "Aesthetic Phone Vibes 13", category: "phone", price: 149, image: "images/phone13.jpeg" },
    { id: 14, name: "Aesthetic Phone Vibes 14", category: "phone", price: 99, image: "images/phone14.jpeg" },
    { id: 15, name: "Aesthetic Phone Vibes 15", category: "phone", price: 149, image: "images/phone15.jpeg" },
    { id: 16, name: "Aesthetic Phone Vibes 16", category: "phone", price: 99, image: "images/phone16.jpeg" },
    { id: 17, name: "Aesthetic Phone Vibes 17", category: "phone", price: 99, image: "images/phone17.jpeg" },
    { id: 18, name: "Aesthetic Phone Vibes 18", category: "phone", price: 149, image: "images/phone18.jpeg" },
    { id: 19, name: "Aesthetic Phone Vibes 19", category: "phone", price: 99, image: "images/phone19.jpeg" },
    { id: 20, name: "Aesthetic Phone Vibes 20", category: "phone", price: 149, image: "images/phone20.jpeg" },

    // ==========================================
    // 💻 DESKTOP WALLPAPERS (1 se 15)
    // ==========================================
    { id: 21, name: "Cozy Desktop Setup 1", category: "desktop", price: 199, image: "images/desktop1.jpeg" },
    { id: 22, name: "Cozy Desktop Setup 2", category: "desktop", price: 199, image: "images/desktop2.jpeg" },
    { id: 23, name: "Cozy Desktop Setup 3", category: "desktop", price: 149, image: "images/desktop3.jpeg" },
    { id: 24, name: "Cozy Desktop Setup 4", category: "desktop", price: 199, image: "images/desktop4.jpeg" },
    { id: 25, name: "Cozy Desktop Setup 5", category: "desktop", price: 149, image: "images/desktop5.jpeg" },
    { id: 26, name: "Cozy Desktop Setup 6", category: "desktop", price: 199, image: "images/desktop6.jpeg" },
    { id: 27, name: "Cozy Desktop Setup 7", category: "desktop", price: 199, image: "images/desktop7.jpeg" },
    { id: 28, name: "Cozy Desktop Setup 8", category: "desktop", price: 149, image: "images/desktop8.jpeg" },
    { id: 29, name: "Cozy Desktop Setup 9", category: "desktop", price: 199, image: "images/desktop9.jpeg" },
    { id: 30, name: "Cozy Desktop Setup 10", category: "desktop", price: 149, image: "images/desktop10.jpeg" },
    { id: 31, name: "Cozy Desktop Setup 11", category: "desktop", price: 199, image: "images/desktop11.jpeg" },
    { id: 32, name: "Cozy Desktop Setup 12", category: "desktop", price: 199, image: "images/desktop12.jpeg" },
    

    // ==========================================
    // 📅 CUTE PLANNERS (1 se 15)
    // ==========================================
    { id: 36, name: "Digital Tracker Planner 1", category: "planner", price: 120, image: "images/planner1.jpeg" },
    { id: 37, name: "Digital Tracker Planner 2", category: "planner", price: 150, image: "images/planner2.jpeg" },
    { id: 38, name: "Digital Tracker Planner 3", category: "planner", price: 99, image: "images/planner3.jpeg" },
    { id: 39, name: "Digital Tracker Planner 4", category: "planner", price: 120, image: "images/planner4.jpeg" },
    { id: 40, name: "Digital Tracker Planner 5", category: "planner", price: 150, image: "images/planner5.jpeg" },
    { id: 41, name: "Digital Tracker Planner 6", category: "planner", price: 120, image: "images/planner6.jpeg" },
    { id: 42, name: "Digital Tracker Planner 7", category: "planner", price: 150, image: "images/planner7.jpeg" },
    { id: 43, name: "Digital Tracker Planner 8", category: "planner", price: 99, image: "images/planner8.jpeg" },
    { id: 44, name: "Digital Tracker Planner 9", category: "planner", price: 120, image: "images/planner9.jpeg" },
    { id: 45, name: "Digital Tracker Planner 10", category: "planner", price: 150, image: "images/planner10.jpeg" },
    { id: 46, name: "Digital Tracker Planner 11", category: "planner", price: 120, image: "images/planner11.jpeg" },
    { id: 47, name: "Digital Tracker Planner 12", category: "planner", price: 150, image: "images/planner12.jpeg" },
    { id: 48, name: "Digital Tracker Planner 13", category: "planner", price: 99, image: "images/planner13.jpeg" },
    { id: 49, name: "Digital Tracker Planner 14", category: "planner", price: 120, image: "images/planner14.jpeg" },
    { id: 50, name: "Digital Tracker Planner 15", category: "planner", price: 150, image: "images/planner15.jpeg" }
];