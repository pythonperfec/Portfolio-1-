const techCategories = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "C++", "SQL", "C", "PHP"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "Vite"],
  },
  {
    title: "Backend & Databases",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "MongoDB",
      "Redis",
      "WebSockets",
      "REST API",
    ],
  },
  {
    title: "Cybersecurity",
    items: [
      "Kali Linux",
      "Burp Suite",
      "Splunk",
      "Nmap",
      "Wireshark",
      "SQLMap",
      "Gobuster",
      "Metasploit",
      "FFUF",
      "Nuclei",
      "Shodan",
    ],
  },
  {
    title: "AI & Computer Vision",
    items: [
      "PyTorch",
      "OpenCV",
      "Vision Transformers",
      "LLMs",
      "Groq API",
      "Ollama",
      "Prompt Engineering",
    ],
  },
  {
    title: "DevOps & Core CS",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Docker Compose",
      "Postman",
      "CI/CD",
      "System Design",
      "Distributed Systems",
    ],
  },
];

const TechStack = () => {
  return (
    <div className="techstack section-container">
      <h2>My Techstack</h2>
      <div className="techstack-grid">
        {techCategories.map((category) => (
          <div className="techstack-card" key={category.title}>
            <h3>{category.title}</h3>
            <div className="techstack-tags">
              {category.items.map((item) => (
                <span className="techstack-tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;
