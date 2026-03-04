export const sampleRooms = [
    {
        name: "Ocean View Suite",
        roomNumber: "101",
        type: "Suite",
        bedType: "King Size",
        maxGuests: 2,
        basePrice: 299,
        floor: 1,
        status: "Available",
        amenities: ["Ocean View", "Balcony", "Mini Bar", "Free WiFi", "Room Service"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Luxurious suite with stunning ocean views and private balcony",
        squareMeters: 45,
        view: "Ocean View",
        smoking: false,
        petFriendly: false
    },
    {
        name: "Family Deluxe Room",
        roomNumber: "205",
        type: "Deluxe",
        bedType: "Queen Size + 2 Single",
        maxGuests: 4,
        basePrice: 199,
        floor: 2,
        status: "Occupied",
        amenities: ["Family Room", "Free WiFi", "TV", "Mini Fridge", "Crib Available"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Spacious family room perfect for parents and children",
        squareMeters: 35,
        view: "Garden View",
        smoking: false,
        petFriendly: true
    },
    {
        name: "Presidential Suite",
        roomNumber: "301",
        type: "Presidential Suite",
        bedType: "King Size",
        maxGuests: 2,
        basePrice: 599,
        floor: 3,
        status: "Reserved",
        amenities: ["Private Pool", "Jacuzzi", "Butler Service", "Private Bar", "Ocean View"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1590073242678-ffee8a96f8d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Ultimate luxury experience with private pool and butler service",
        squareMeters: 120,
        view: "Ocean View",
        smoking: false,
        petFriendly: false
    },
    {
        name: "Standard Single Room",
        roomNumber: "102",
        type: "Single Room",
        bedType: "Single",
        maxGuests: 1,
        basePrice: 99,
        floor: 1,
        status: "Available",
        amenities: ["Free WiFi", "TV", "Desk", "Air Conditioning"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Comfortable single room with all essential amenities",
        squareMeters: 20,
        view: "City View",
        smoking: false,
        petFriendly: false
    },
    {
        name: "Double Room",
        roomNumber: "203",
        type: "Double Room",
        bedType: "Queen Size",
        maxGuests: 2,
        basePrice: 149,
        floor: 2,
        status: "Maintenance",
        amenities: ["Free WiFi", "TV", "Mini Bar", "Air Conditioning"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Classic double room with modern amenities",
        squareMeters: 25,
        view: "Garden View",
        smoking: false,
        petFriendly: false
    }
]; 