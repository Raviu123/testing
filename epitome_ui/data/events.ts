import { Event } from '@/types/event';

export const events: Event[] = [
    {
        id: 1,
        name: "Code Sprint",
        description: "24-hour coding marathon where you build innovative solutions to real-world problems. Show off your coding skills!",
        type: "team",
        teamSize: 4,
        date: "March 15, 2026",
        time: "9:00 AM - 9:00 AM",
        venue: "Tech Block, Room 301",
        prizePool: "₹50,000",
        category: "Tech"
    },
    {
        id: 2,
        name: "UI/UX Design Challenge",
        description: "Create stunning user interfaces and experiences. Design that speaks, layouts that convert!",
        type: "individual",
        date: "March 16, 2026",
        time: "10:00 AM - 4:00 PM",
        venue: "Design Studio, Room 105",
        prizePool: "₹25,000",
        category: "Design"
    },
    {
        id: 3,
        name: "Valorant Tournament",
        description: "5v5 tactical shooter championship. Bring your A-game and dominate the battlefield!",
        type: "team",
        teamSize: 5,
        date: "March 17, 2026",
        time: "11:00 AM onwards",
        venue: "Gaming Arena, Ground Floor",
        prizePool: "₹40,000",
        category: "Gaming"
    },
    {
        id: 4,
        name: "Pitch Perfect",
        description: "Got a startup idea? Pitch it to investors and industry experts. Your big break awaits!",
        type: "team",
        teamSize: 3,
        date: "March 18, 2026",
        time: "2:00 PM - 6:00 PM",
        venue: "Auditorium Hall",
        prizePool: "₹75,000",
        category: "Business"
    },
    {
        id: 5,
        name: "Photography Walk",
        description: "Capture the beauty around campus. Best shots win exciting prizes and recognition!",
        type: "individual",
        date: "March 16, 2026",
        time: "6:00 AM - 12:00 PM",
        venue: "Main Gate Assembly",
        prizePool: "₹15,000",
        category: "Creative"
    },
    {
        id: 6,
        name: "AI/ML Workshop",
        description: "Hands-on workshop on building intelligent systems. Learn from industry experts!",
        type: "individual",
        date: "March 15, 2026",
        time: "2:00 PM - 5:00 PM",
        venue: "Seminar Hall B",
        prizePool: "Certificates + Goodies",
        category: "Tech"
    },
    {
        id: 7,
        name: "Dance Battle",
        description: "Showcase your moves in this epic dance competition. Solo or crew - bring the heat!",
        type: "team",
        teamSize: 6,
        date: "March 19, 2026",
        time: "5:00 PM - 9:00 PM",
        venue: "Open Air Theatre",
        prizePool: "₹35,000",
        category: "Cultural"
    },
    {
        id: 8,
        name: "Quiz Mania",
        description: "Test your knowledge across various domains. Quick thinking and team coordination win!",
        type: "team",
        teamSize: 2,
        date: "March 17, 2026",
        time: "3:00 PM - 5:00 PM",
        venue: "Conference Room A",
        prizePool: "₹20,000",
        category: "General"
    }
];

export const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
        "Tech": "var(--neu-cyan)",
        "Design": "var(--neu-magenta)",
        "Gaming": "var(--neu-purple)",
        "Business": "var(--neu-yellow)",
        "Creative": "var(--neu-coral)",
        "Cultural": "var(--neu-lime)",
        "General": "var(--neu-orange)"
    };
    return colors[category] || "var(--neu-yellow)";
};

export const getEventById = (id: number): Event | undefined => {
    return events.find(event => event.id === id);
};
