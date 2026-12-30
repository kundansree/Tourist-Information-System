export interface Destination {
    id: number;
    name: string;
    location: string;
    category: string;
    tagline: string;
    description: string;
    image: string;
    bestTime: string;
}

export const categories = [
    "All",
    "Mountains",
    "Nature",
    "Heritage",
    "Beaches",
    "Adventure",
    "Culture",
];

export const destinations: Destination[] = [
    {
        id: 1,
        name: "Ladakh",
        location: "Ladakh, India",
        category: "Mountains",
        tagline: "Beyond the clouds.",
        description:
            "Discover dramatic mountain passes, crystal-clear lakes and landscapes that feel like another world.",
        image: "ladakh.webp",
        bestTime: "May – September",
    },
    {
        id: 2,
        name: "Kerala",
        location: "Kerala, India",
        category: "Nature",
        tagline: "Into the green.",
        description:
            "Escape into mist-covered hills, peaceful backwaters and endless stretches of lush tea plantations.",
        image: "kerala.webp",
        bestTime: "September – March",
    },
    {
        id: 3,
        name: "Rajasthan",
        location: "Rajasthan, India",
        category: "Heritage",
        tagline: "Stories in stone.",
        description:
            "Explore magnificent palaces, ancient forts and vibrant cities shaped by centuries of royal history.",
        image: "rajasthan.webp",
        bestTime: "October – March",
    },
    {
        id: 4,
        name: "Goa",
        location: "Goa, India",
        category: "Beaches",
        tagline: "Chasing the tides.",
        description:
            "Find golden beaches, coastal villages, tropical sunsets and a slower rhythm of life.",
        image: "goa.webp",
        bestTime: "November – February",
    },
    {
        id: 5,
        name: "Manali",
        location: "Himachal Pradesh, India",
        category: "Adventure",
        tagline: "Rise above it all.",
        description:
            "Journey through snowy mountains, pine forests and winding trails in the heart of the Himalayas.",
        image: "manali.webp",
        bestTime: "March – June",
    },
    {
        id: 6,
        name: "Varanasi",
        location: "Uttar Pradesh, India",
        category: "Culture",
        tagline: "Where time stands still.",
        description:
            "Experience ancient traditions, sacred riverside ghats and the timeless spirit of a historic city.",
        image: "varanasi.webp",
        bestTime: "October – March",
    },
];
