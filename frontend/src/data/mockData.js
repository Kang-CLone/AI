export const aiNews = [
  {
    id: 1,
    title: "OpenAI Announces GPT-5 with Revolutionary Multimodal Capabilities",
    summary: "OpenAI unveils GPT-5, featuring advanced reasoning, real-time video processing, and improved mathematical capabilities that surpass human-level performance in multiple domains.",
    category: "Model Release",
    source: "OpenAI Blog",
    publishedAt: "2025-01-15T10:30:00Z",
    readTime: "3 min read",
    trending: true,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    tags: ["GPT-5", "OpenAI", "Multimodal", "Breakthrough"]
  },
  {
    id: 2,
    title: "Google DeepMind Achieves Quantum AI Breakthrough in Drug Discovery",
    summary: "Revolutionary quantum-classical hybrid AI system accelerates drug discovery process by 1000x, potentially revolutionizing pharmaceutical research and development.",
    category: "Research",
    source: "Nature AI",
    publishedAt: "2025-01-15T08:15:00Z",
    readTime: "5 min read",
    trending: true,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop",
    tags: ["Google", "DeepMind", "Quantum AI", "Drug Discovery"]
  },
  {
    id: 3,
    title: "Anthropic Releases Claude 4: Setting New Standards in AI Safety",
    summary: "Claude 4 introduces constitutional AI framework with enhanced safety measures, transparent reasoning, and human-aligned decision making capabilities.",
    category: "Model Release",
    source: "Anthropic",
    publishedAt: "2025-01-15T06:45:00Z",
    readTime: "4 min read",
    trending: false,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop",
    tags: ["Anthropic", "Claude 4", "AI Safety", "Constitutional AI"]
  },
  {
    id: 4,
    title: "Meta's New AI Chip Delivers 10x Performance Improvement",
    summary: "Meta unveils custom AI training chip that dramatically reduces training time and energy consumption for large language models and computer vision systems.",
    category: "Hardware",
    source: "Meta AI",
    publishedAt: "2025-01-14T16:20:00Z",
    readTime: "3 min read",
    trending: true,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop",
    tags: ["Meta", "AI Chip", "Hardware", "Performance"]
  },
  {
    id: 5,
    title: "Breakthrough in AI-Powered Robotics: Humanoid Robots in Manufacturing",
    summary: "Tesla's Optimus robots begin real-world deployment in automotive manufacturing, marking a significant milestone in practical AI robotics applications.",
    category: "Robotics",
    source: "Tesla Blog",
    publishedAt: "2025-01-14T14:30:00Z",
    readTime: "4 min read",
    trending: false,
    image: "https://images.unsplash.com/photo-1516192518150-0d8fee5425e3?w=800&h=400&fit=crop",
    tags: ["Tesla", "Optimus", "Robotics", "Manufacturing"]
  },
  {
    id: 6,
    title: "AI Startup Raises $500M Series B for Revolutionary Brain-Computer Interface",
    summary: "Neuralink competitor achieves major funding milestone with breakthrough non-invasive brain-computer interface technology for medical applications.",
    category: "Funding",
    source: "TechCrunch",
    publishedAt: "2025-01-14T12:00:00Z",
    readTime: "6 min read",
    trending: true,
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=400&fit=crop",
    tags: ["BCI", "Funding", "Medical AI", "Neurotechnology"]
  },
  {
    id: 7,
    title: "Microsoft Copilot Integration Transforms Enterprise Productivity",
    summary: "New enterprise study shows 40% productivity increase across Fortune 500 companies implementing Microsoft's AI-powered Copilot suite.",
    category: "Enterprise",
    source: "Microsoft",
    publishedAt: "2025-01-14T09:15:00Z",
    readTime: "5 min read",
    trending: false,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    tags: ["Microsoft", "Copilot", "Enterprise", "Productivity"]
  },
  {
    id: 8,
    title: "AI Art Generator Creates First AI-Human Collaborative Museum Exhibition",
    summary: "Revolutionary AI art system collaborates with human artists to create stunning exhibition pieces, blurring the lines between human and artificial creativity.",
    category: "Creative AI",
    source: "AI Art Today",
    publishedAt: "2025-01-13T18:45:00Z",
    readTime: "4 min read",
    trending: false,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=400&fit=crop",
    tags: ["AI Art", "Creative AI", "Collaboration", "Museum"]
  }
];

export const categories = [
  { id: 'all', name: 'All News', count: aiNews.length },
  { id: 'model-release', name: 'Model Release', count: aiNews.filter(n => n.category === 'Model Release').length },
  { id: 'research', name: 'Research', count: aiNews.filter(n => n.category === 'Research').length },
  { id: 'hardware', name: 'Hardware', count: aiNews.filter(n => n.category === 'Hardware').length },
  { id: 'robotics', name: 'Robotics', count: aiNews.filter(n => n.category === 'Robotics').length },
  { id: 'funding', name: 'Funding', count: aiNews.filter(n => n.category === 'Funding').length },
  { id: 'enterprise', name: 'Enterprise', count: aiNews.filter(n => n.category === 'Enterprise').length },
  { id: 'creative-ai', name: 'Creative AI', count: aiNews.filter(n => n.category === 'Creative AI').length }
];

export const trendingTopics = [
  { topic: "GPT-5", count: 156, change: "+23%" },
  { topic: "Quantum AI", count: 89, change: "+45%" },
  { topic: "AI Safety", count: 67, change: "+12%" },
  { topic: "Robotics", count: 54, change: "+34%" },
  { topic: "AI Chips", count: 43, change: "+67%" },
  { topic: "Brain-Computer Interface", count: 38, change: "+89%" }
];

export const aiCompanies = [
  { name: "OpenAI", marketCap: "$86B", change: "+2.3%" },
  { name: "Anthropic", marketCap: "$18B", change: "+4.1%" },
  { name: "Google DeepMind", marketCap: "$1.7T", change: "+1.2%" },
  { name: "Meta AI", marketCap: "$850B", change: "+3.5%" }
];