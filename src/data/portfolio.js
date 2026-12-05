// ─── Personal Info ────────────────────────────────────────────────────────────
export const personal = {
  name: "Edwin Kwadwo Tenagyei",
  title: "ML Engineer",
  roles: ["ML Engineer", "Data Scientist", "Software Engineer"],
  tagline: "Building intelligent systems, from research to production.",
  email: "edwintenagyei97@yahoo.com",
  location: "Brisbane, Australia",
  github: "https://github.com/edwintenagyei367",
  linkedin: "https://www.linkedin.com/in/tenagyei-edwin-kwadwo-971470143/",
  scholar: "https://scholar.google.com/citations?user=VoIFrp7h-tIC&hl=en",
  resumeUrl: "/Resume.pdf",
  avatar: null,
};

// ─── About ────────────────────────────────────────────────────────────────────
export const about = {
  bio: [
    "I'm an AI Researcher/ML Engineer and Software Engineer based in Brisbane, Australia, with a passion for building intelligent systems that bridge the gap between research and real-world impact. My work spans machine learning, computer vision, and applied data science.",
    "On the engineering side, I design and build full-stack applications that bring AI capabilities to life — from data pipelines to polished user interfaces. I believe the best research is the kind that ships.",
  ],
};

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skills = [
  {
    category: "AI & Machine Learning",
    items: ["PyTorch", "TensorFlow", "Pandas", "Numpy", "Matplotlib", "OpenCV", 
      "Scikit-learn", "Computer Vision", "LLMs"],
  },
  // {
  //   category: "Data Science",
  //   items: ["Python", "Pandas", "NumPy", "SQL", "Matplotlib", "Jupyter"],
  // },
  {
    category: "Software Development",
    items: ["Android", "Java/Kotlin", "Flutter", "JavaScript", "React", "FastAPI", "Flask", "Django", "PostgreSQL", "REST APIs",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Docker", "Git", "Github Actions", "CI/CD"],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: "Stayfinder-v1",
    description:
      "Stayfinder-v1 is a responsive accommodation discovery app built with React, Tailwind CSS, and React Router. Browse stays, filter by location and nightly price, explore property details, and save favourites that persist after a refresh.",
    tags: ["React", "Tailwind CSS"],
    github: "https://github.com/edwintenagyei367/stayfinder-v1",
    live: "https://stayfinder-v1.vercel.app/",
    featured: true,
  },
  {
    title: "Abstract Clear",
    description:
      "A webapp that summarizes the abstract of a research paper using OpenAI API.",
    tags: ["Python", "OpenAI"],
    github: "https://github.com/edwintenagyei367/AbstractClear",
    live: null,
    featured: true,
  },
  {
    title: "SASB",
    description:
      "An English hymnal mobile app for Salvation Army Church.",
    tags: ["Flutter"],
    github: "https://github.com/edwintenagyei367/SASB",
    live: null,
    featured: true,
  },
   {
    title: "Face Recognition and Thermal Scan",
    description:
      "Android Mobile Application for Face Recognition and Thermal Scan.",
    tags: ["Android ", "TensorFlow", "Python", "Rest API"],
    github: null,
    live: null,
    featured: true,
  },
  {
    title: "Human Action Detection Platform",
    description:
      "Web application for detecting and localising human actions in video.",
    tags: ["Flask ","Pytorch"],
    github: null,
    live: null,
    featured: true,
  },
  {
    title: "Custormer Churn Prediction System",
    description:
      "An end-to-end machine learning project that predicts whether a customer is likely to churn.",
    tags: ["Python ","Flask", "CI/CD"],
    github: "https://github.com/edwintenagyei367/Customer-Churn-Prediction-System",
    live: null,
    featured: true,
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────
export const experience = [
  {
    role: "PhD Researcher - Machine Learning and Efficient Deep Learning",
    company: "ARC Research Hub for Driving Farming Productivity and Disease Prevention",
    period: "Feb. 2023 — Aug. 2026",
    location: "Brisbane, QLD, Australia",
    description: [
      "Analysed high-dimensional datasets and developed efﬁcient predictive and classiﬁcation models, balancing accuracy, scalability,and computational efﬁciency.",
      "Built end-to-end data and machine learning pipelines using Python and PyTorch, covering preprocessing, feature engineering,training, validation, optimisation, and inference.",
      "Evaluated predictive performance through comparative benchmarking and improved model efﬁciency using parameter reduction and architectural reﬁnement.",
    ],
  },
  {
    role: "AI Algorithm Engineer Intern",
    company: "Chengdu Hongchengyun Company Limited (HCYTech)",
    period: "Sep. 2021 — Jan. 2022",
    location: "Chengdu, Sichuan, P.R. China",
    description: [
      "Developed and deployed computer vision models for facial recognition and thermal scanning applications.",
      "Integrated trained deep learning models into Android and Linux systems.",
      "Built Python backend services and REST APIs supporting real-time data ingestion and inference.",
    ],
  },
  {
    role: "Machine Learning and Video Processing Researcher",
    company: "UESTC Software Engineering Laboratory",
    period: "Sep. 2019 — Dec. 2021",
    location: "Chengdu, Sichuan, P.R. China",
    description: [
      "Developed machine learning models for video surveillance, human action detection, and classiﬁcation.",
      "Analysed large video datasets, evaluated model performance, and improved detection accuracy.",
      "Published research ﬁndings and presented technical results to academic supervisors and collaborators.",
    ],
  },
  {
    role: "Java & JavaScript Programmer Intern",
    company: "Coding First Company",
    period: "Apr. 2018 — Jul. 2018",
    location: "Chengdu, Sichuan, P.R. China",
    description: [
      "Delivered hands-on programming instruction and developed interactive software projects.",
      "Strengthened communication skills by translating technical concepts for non-technical learners.",
    ],
  },
];


export const publications = [
  {
    title: "Structured Hyperedge Adaptation for Parameter-Efficient Fine-Tuning of Vision Transformers",
    authors: "Edwin Kwadwo Tenagyei, Lei Wang, Ugochukwu Ejike Akpudo, Jun Zhou, Yongsheng Gao",
    venue: "European Conference on Computer Vision (ECCV)",
    type: "conference",
    year: "2026",
    doi: "https://doi.org/10.1007/978-3-032-37574-2_5",
  },
  {
    title: "Beyond Fine-Tuning: The Present and Future of Parameter-Efficient Fine-Tuning in Vision Transformers",
    authors: "Edwin Kwadwo Tenagyei, Lei Wang, Yongsheng Gao",
    venue: "Companion Proceedings of the ACM Web Conference 2026",
    type: "conference",
    year: "2026",
    doi: "https://doi.org/10.1145/3774905.3794673",
  },
  {
    title: "Multimodal Motion Tracking: A Review",
    authors: "Evans Aidoo, Oliver Custance, Edwin Kwadwo Tenagyei, Chuan Dai, Minsi Chen, Zhijie Xu",
    venue: "IEEE Sensors Journal",
    type: "journal",
    year: "2026",
    doi: "10.1109/JSEN.2026.3701620",
  },
  {
    title: "MEN: leveraging explainable multimodal encoding network for precision prediction of CYP450 inhibitors",
    authors: "Abena Achiaa Atwereboannah, Wei-Ping Wu, Mugahed A Al-Antari, Sophyani B Yussif, Chukwuebuka J Ejiyi, Edwin K Tenagyei, Grace-Mercure B Kissanga, Gyarteng SA Emmanuel, Yeong Hyeon Gu, Emmanuel Ahene",
    venue: "Scientific Reports",
    type: "journal",
    year: "2025",
    doi: "https://doi.org/10.1038/s41598-025-04982-6",
  },
  {
    title: "LiSENCE: A Hybrid Ligand and Sequence Encoder Network for Predicting CYP450 Inhibitors in Safe Multidrug Administration",
    authors: "Abena Achiaa Atwereboannah, Wei-Ping Wu, Sophyani B Yussif, Muhammed Amin Abdullah, Edwin K Tenagyei, Chiagoziem C Ukuoma, Yeong Hyeon Gu, Mugahed A Al-antari",
    venue: "Mathemathics",
    type: "journal",
    year: "2025",
    doi: "https://doi.org/10.3390/math13010099",
  },
  {
    title: "Interpretable Protocol: A Novel Learning Strategy for COVID-19 Diagnosis on Chest-X-Ray Images",
    authors: "Yi Liao, Weichuan Zhang, Edwin Kwadwo Tenagyei, Ugochukwu Ejike Akpudo, Yongsheng Gao",
    venue: "International Conference on Intelligent and Innovative Computing Applications",
    type: "conference",
    year: "2024",
    doi: "https://doi.org/10.59200/ICONIC.2024.004",
  },
  {
    title: "Evaluating Concept Explanations for CNNs Under Adversarial Image Transformations",
    authors: "Ugochukwu Ejike Akpudo, Yongsheng Gao, Andrew Lewis, Edwin Kwadwo Tenagyei, Yi Liao, Jun Zhou",
    venue: "International Conference on Intelligent and Innovative Computing Applications",
    type: "conference",
    year: "2024",
    doi: "https://doi.org/10.59200/ICONIC.2024.006",
  },
  {
    title: "LinCNNFormer: Hybrid Linear Vision Transformer Based on Convolution Neural Network and Linear Attention",
    authors: "Edwin Kwadwo Tenagyei, Yongsheng Gao, Andrew Lewis, Nick Nikzad, Jun Zhou",
    venue: "International Conference on Digital Image Computing: Techniques and Applications (DICTA)",
    type: "conference",
    year: "2024",
    doi: "10.1109/DICTA63115.2024.00024",
  },
  {
    title: "GITPose: going shallow and deeper using vision transformers for human pose estimation",
    authors: "Evans Aidoo, Xun Wang, Zhenguang Liu, Abraham Opanfo Abbam, Edwin Kwadwo Tenagyei, Victor Nonso Ejianya, Seth Larweh Kodjiku, Esther Stacy EB Aggrey",
    venue: "Complex & Intelligent Systems",
    type: "journal",
    year: "2024",
    doi: "https://doi.org/10.1007/s40747-024-01361-y",
  },
  {
    title: "Enhancing Alzheimer's Disease Classification using 3D Convolutional Neural Network and Multilayer Perceptron Model with Attention Network.",
    authors: "Enoch A Frimpong, Zhiguang Qin, Regina E Turkson, Bernard M Cobbinah, Edward Y Baagyere, Edwin K Tenagyei",
    venue: "KSII Transactions on Internet & Information Systems ",
    type: "journal",
    year: "2023",
    doi: "10.3837/tiis.2023.11.002",
  },
  {
    title: "Heart sound classification using residual neural network and convolution block attention module",
    authors: "Enoch Adjei Frimpong, Qin Zhiguang, Tenagyei Edwin Kwadwo, Patamia Agbeshi Rutherford, Edward Y Baagyere, Regina Esi Turkson",
    venue: "19th International Computer Conference on Wavelet Active Media Technology and Information Processing (ICCWAMTIP)",
    type: "conference",
    year: "2022",
    doi: "10.1109/ICCWAMTIP56608.2022.10016549",
  },
  {
    title: "Efficient 3D residual network on MRI data for neurodegenerative disease classification",
    authors: "Linda Delali Fiasam, Yunbo Rao, Collins Sey, Isaac Osei Agyemang, Cobbinah Bernard Mawuli, Edwin Kwadwo Tenagyei",
    venue: "Thirteenth International Conference on Graphics and Image Processing (ICGIP 2021)",
    type: "conference",
    year: "2022",
    doi: "https://doi.org/10.1117/12.2623238",
  },
  {
    title: "Protein-Ligand Binding Affinity Prediction Using Deep Learning",
    authors: "Abena Achiaa Atwereboannah, Wei-Ping Wu, Lei Ding, Sophyani B Yussif, Edwin Kwadwo Tenagyei",
    venue: "18th International Computer Conference on Wavelet Active Media Technology and Information Processing (ICCWAMTIP)",
    type: "conference",
    year: "2021",
    doi: "10.1109/ICCWAMTIP53232.2021.9674118",
  },
  {
    title: "Transformer based multimodal speech emotion recognition with improved neural networks",
    authors: "Rutherford Agbeshi Patamia, Wu Jin, Kingsley Nketia Acheampong, Kwabena Sarpong, Edwin Kwadwo Tenagyei",
    venue: "IEEE 2nd International Conference on Pattern Recognition and Machine Learning",
    type: "conference",
    year: "2021",
    doi: "10.1109/PRML52754.2021.9520692",
  },
  {
    title: "Robust Real-Time Human Action Detection through the Fusion of 3D and 2D CNN",
    authors: "Edwin Kwadwo Tenagyei, Zongbo Hao, Kwadwo Kusi, Kwabena Sarpong",
    venue: " IEEE 2nd International Conference on Pattern Recognition and Machine Learning",
    type: "conference",
    year: "2021",
    doi: "10.1109/PRML52754.2021.9520696",
  },
  {
    title: "Perfecting Short-term Stock Predictions with Multi-Attention Networks in Noise-free Settings",
    authors: "Kwabena Sarpong, Bei Hui, Xue Zhou, Rutherford Agbeshi Patamia, Edwin Kwadwo Tenagyei",
    venue: " The 2nd International Conference on Computing and Data Science",
    type: "conference",
    year: "2021",
    doi: "https://doi.org/10.1145/3448734.3450779",
  },
  {
    title: "Design and implementation of hospital reservation System on Android",
    authors: "Tenagyei Edwin Kwadwo, Kwadwo Kusi, Patamia Agbeshi Rutherford",
    venue: " International Journal of Computer Science and Information Security (IJCSIS)",
    type: "journal",
    year: "2019",
    doi: "https://www.researchgate.net/profile/Rutherford_Patamia/publication/353317532_Design_and_Implementation_of_Hospital_Reservation_System_on_Android/links/60f34dc516f9f313008ec43e/Design-and-Implementation-of-Hospital-Reservation-System-on-Android.pdf",
  },
];
