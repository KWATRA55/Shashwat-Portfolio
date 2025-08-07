import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

export const portfolioData = {
  name: "Shashwat Kwatra",
  // You can write a short bio about yourself here
  bio: "A passionate Backend & Blockchain Developer with a knack for building robust, scalable applications. I thrive on solving complex problems and turning innovative ideas into reality, from AI-driven financial tools to decentralized verification systems.",
  contact: {
    email: "shashwatkwatra55@gmail.com",
    phone: "+1 437-818-8596",
    socials: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/shashwat-kwatra-8110ba1bb/",
        icon: <FaLinkedin />,
      },
      {
        name: "GitHub",
        url: "https://github.com/KWATRA55",
        icon: <FaGithub />,
      },
      {
        name: "Email",
        url: "mailto:shashwatkwatra55@gmail.com",
        icon: <HiOutlineMail />,
      },
    ],
  },
  education: [
    {
      institution: "York University",
      degree: "Post Graduate Certificate in Blockchain & Backend Development",
      duration: "Sept 2024 – May 2025",
    },
    {
      institution: "Georgian College",
      degree: "Post Graduate Certificate in Big Data Analytics",
      duration: "Sept 2023 – May 2024",
    },
    {
      institution: "Gurugram University",
      degree: "Bachelor of Technology in Computer Science (AI Specialization)",
      duration: "Aug 2019 – June 2023",
    },
  ],
  experience: [
    {
      role: "Software Developer (Part-time)",
      company: "Aura Property Management Inc.",
      duration: "Jan 2024 – Jan 2025",
      description: [
        "Worked on custom property management platform leveraging React and Firebase to streamline rental tracking.",
        "Rebuilt the company’s website using Next.js, implementing SSR to enhance site performance.",
      ],
    },
    {
      role: "Coding Instructor (Seasonal)",
      company: "Kids Great Minds",
      duration: "Oct 2023 – Dec 2023",
      description: [
        "Mentored students in developing interactive games, fostering independent problem-solving skills.",
        "Cultivated an inclusive classroom environment by adapting teaching methods to individual learning paces.",
      ],
    },
    {
      role: "React Developer Internship",
      company: "MCLabs Private Limited",
      duration: "Jun 2023 – Aug 2023",
      description: [
        "Engineered a key voice command feature using React.js and the Web Speech API for an Emergency Support System.",
        "Identified and resolved over 20 front-end bugs, boosting application performance by 15%.",
      ],
    },
    {
      role: "Full Stack Developer Internship",
      company: "Hexbolt Technologies",
      duration: "Feb 2023 – June 2023",
      description: [
        "Worked on an algorithmic trading platform with a Node.js backend and Next.js front-end.",
        "Developed 10+ e-commerce templates using Next.js, integrating with a Saleor (GraphQL) backend.",
      ],
    },
  ],
  projects: [
    {
      title: "StockSense AI",
      techStack: ["Python", "Google Gemini", "FastAPI", "Pandas"],
      description: "Developed a Python AI core that analyzes market sentiment and technical indicators (RSI, VWAP) to generate a predictive score via a RESTful API.",
      link: "https://github.com/shashwat/StockSense-AI", // Replace with your actual link
    },
    {
      title: "EduVerify",
      techStack: ["Solidity", "React", "IPFS", "Hardhat"],
      description: "Authored Solidity smart contracts for decentralized credential storage and developed a React dApp for instant on-chain verification.",
      link: "https://github.com/shashwat/EduVerify", // Replace with your actual link
    },
    {
      title: "FaceAuth",
      techStack: ["Python", "OpenCV", "TensorFlow", "Streamlit"],
      description: "Trained a custom CNN for facial recognition and built a Streamlit app for real-time biometric authentication against user profiles.",
      link: "https://github.com/shashwat/FaceAuth", // Replace with your actual link
    },
  ],
  skills: {
    languages: ["Java", "Python", "C/C++", "SQL (Postgres)", "JavaScript", "HTML/CSS", "Solidity"],
    frameworks: ["React", "Node.js", "Next.js", "Express.js", "FastAPI", "Hardhat"],
    developerTools: ["Git", "Docker", "Firebase", "AWS", "GCP", "PostgreSQL", "MongoDB", "Snowflake", "Jest"],
    libraries: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "Numpy", "OpenCV", "Ethers.js"],
  },
};