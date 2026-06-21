import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const colleges = [
    {
      name: "IIT Delhi",
      location: "New Delhi",
      state: "Delhi",
      fees: 200000,
      rating: 4.8,
      type: "Public",
      stream: "Engineering",
      overview: "Indian Institute of Technology Delhi is one of the most prestigious engineering institutions in India, known for cutting-edge research and world-class faculty.",
      placements: { averagePackage: 2100000, highestPackage: 25000000, placementRate: 95 },
      courses: ["B.Tech CSE", "B.Tech ECE", "B.Tech Mechanical", "M.Tech", "PhD"],
      reviews: [
        { user: "Rahul S", rating: 5, comment: "Best decision of my life. Amazing faculty and campus life." },
        { user: "Priya M", rating: 4, comment: "Great placements and research opportunities." }
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b6/IIT_Delhi_logo.svg/200px-IIT_Delhi_logo.svg.png"
    },
    {
      name: "IIT Bombay",
      location: "Mumbai",
      state: "Maharashtra",
      fees: 210000,
      rating: 4.9,
      type: "Public",
      stream: "Engineering",
      overview: "IIT Bombay is consistently ranked among the top engineering colleges in India with excellent industry connections and startup culture.",
      placements: { averagePackage: 2300000, highestPackage: 28000000, placementRate: 97 },
      courses: ["B.Tech CSE", "B.Tech EE", "B.Tech Chemical", "M.Tech", "MBA"],
      reviews: [
        { user: "Amit K", rating: 5, comment: "World class infrastructure and amazing peer group." },
        { user: "Sneha R", rating: 5, comment: "The startup ecosystem here is unmatched." }
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5e/IIT_Bombay_Logo.svg/200px-IIT_Bombay_Logo.svg.png"
    },
    {
      name: "BITS Pilani",
      location: "Pilani",
      state: "Rajasthan",
      fees: 450000,
      rating: 4.6,
      type: "Private",
      stream: "Engineering",
      overview: "BITS Pilani is a premier private engineering institution known for its flexible curriculum and strong industry partnerships through the PRACTICE School program.",
      placements: { averagePackage: 1800000, highestPackage: 20000000, placementRate: 92 },
      courses: ["B.Tech CSE", "B.Tech EEE", "B.Pharma", "MSc", "MBA"],
      reviews: [
        { user: "Vikram T", rating: 4, comment: "Practice School internships are a game changer." },
        { user: "Ananya P", rating: 5, comment: "Freedom to choose courses is amazing." }
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/BITS_Pilani-Logo.svg/200px-BITS_Pilani-Logo.svg.png"
    },
    {
      name: "NIT Trichy",
      location: "Tiruchirappalli",
      state: "Tamil Nadu",
      fees: 150000,
      rating: 4.5,
      type: "Public",
      stream: "Engineering",
      overview: "NIT Trichy is one of the top National Institutes of Technology known for its academic excellence and strong alumni network.",
      placements: { averagePackage: 1500000, highestPackage: 15000000, placementRate: 90 },
      courses: ["B.Tech CSE", "B.Tech Mechanical", "B.Tech Civil", "M.Tech", "MCA"],
      reviews: [
        { user: "Karthik N", rating: 4, comment: "Great faculty and excellent placement cell." },
        { user: "Divya L", rating: 4, comment: "Campus is beautiful and facilities are top notch." }
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4d/NIT_Trichy_Logo.png/200px-NIT_Trichy_Logo.png"
    },
    {
      name: "VIT Vellore",
      location: "Vellore",
      state: "Tamil Nadu",
      fees: 380000,
      rating: 4.2,
      type: "Private",
      stream: "Engineering",
      overview: "VIT Vellore is one of India's largest private universities with strong industry connections and a vibrant campus life.",
      placements: { averagePackage: 1200000, highestPackage: 12000000, placementRate: 85 },
      courses: ["B.Tech CSE", "B.Tech IT", "B.Tech ECE", "MBA", "MCA"],
      reviews: [
        { user: "Rohan G", rating: 4, comment: "Great exposure to industry through various events." },
        { user: "Meera S", rating: 3, comment: "Good college but very large batch size." }
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/8/86/VIT_University_Logo.png/200px-VIT_University_Logo.png"
    },
    {
      name: "Delhi University",
      location: "New Delhi",
      state: "Delhi",
      fees: 50000,
      rating: 4.3,
      type: "Public",
      stream: "Arts",
      overview: "University of Delhi is one of India's largest and most prestigious universities offering a wide range of undergraduate and postgraduate programs.",
      placements: { averagePackage: 800000, highestPackage: 5000000, placementRate: 75 },
      courses: ["BA Economics", "BA English", "BCom", "BSc", "MA"],
      reviews: [
        { user: "Ishaan V", rating: 4, comment: "The diversity of courses and students is incredible." },
        { user: "Nisha B", rating: 4, comment: "North Campus has amazing energy and culture." }
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8a/Delhi_University_logo.svg/200px-Delhi_University_logo.svg.png"
    },
    {
      name: "Manipal Institute of Technology",
      location: "Manipal",
      state: "Karnataka",
      fees: 420000,
      rating: 4.1,
      type: "Private",
      stream: "Engineering",
      overview: "MIT Manipal is a well-known private engineering college with strong industry connections and a vibrant international student community.",
      placements: { averagePackage: 1100000, highestPackage: 10000000, placementRate: 83 },
      courses: ["B.Tech CSE", "B.Tech Mechanical", "B.Tech Biomedical", "MBA", "MCA"],
      reviews: [
        { user: "Arjun H", rating: 4, comment: "Amazing campus life and good placement opportunities." },
        { user: "Pooja R", rating: 3, comment: "Fees are high but the experience is worth it." }
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Manipal_Institute_of_Technology_logo.png/200px-Manipal_Institute_of_Technology_logo.png"
    },
    {
      name: "SRCC Delhi",
      location: "New Delhi",
      state: "Delhi",
      fees: 30000,
      rating: 4.6,
      type: "Public",
      stream: "Commerce",
      overview: "Shri Ram College of Commerce is India's top commerce college under Delhi University, known for producing top business leaders and entrepreneurs.",
      placements: { averagePackage: 1200000, highestPackage: 8000000, placementRate: 88 },
      courses: ["BCom Hons", "BA Economics Hons", "MCom"],
      reviews: [
        { user: "Tanvi M", rating: 5, comment: "Best commerce college in India, period." },
        { user: "Kabir S", rating: 4, comment: "The alumni network is incredibly strong." }
      ],
      image: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a0/Shri_Ram_College_of_Commerce_logo.png/200px-Shri_Ram_College_of_Commerce_logo.png"
    }
  ]

  for (const college of colleges) {
    await prisma.college.create({ data: college })
  }

  console.log('✅ Seeded', colleges.length, 'colleges')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())