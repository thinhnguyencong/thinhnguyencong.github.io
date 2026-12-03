/*
 * EDIT THIS FILE ONLY.
 * Change the text inside the quotes; add or remove whole entries in the arrays.
 * Empty fields (email, cv, linkedin, ...) are hidden automatically.
 * In news text, wrap words in **double asterisks** to make them bold.
 */
window.PROFILE = {
  name: "Thinh Nguyen-Cong",
  shortName: "thinh",
  pageTitle: "Thinh Nguyen-Cong",
  description:
    "Thinh Nguyen-Cong is a PhD student in Computer Science at Virginia Commonwealth University working on quantum optimization: quantum annealing, Ising/QUBO formulations and learning-augmented combinatorial optimization.",
  position: "PhD Student in Computer Science · Quantum Optimization",
  affiliation: "Virginia Commonwealth University",
  location: "Richmond, VA",
  timezone: "America/New_York",
  status: "Open to collaborations",
  bio:
    "I work on quantum optimization: how to cast hard combinatorial problems as Ising and QUBO Hamiltonians, and how to solve them well on quantum annealers and on classical hardware at scale. My research spans hardware-aware quantum annealing, spectral and learning-based methods for large-scale Ising optimization, and machine learning on graphs for combinatorial problems. Before my PhD I studied Mathematics and Informatics at Hanoi University of Science and Technology, worked on graph learning at HySonLab, and led the R&D department of a Vietnamese fintech company, building AI systems for finance.",
  photo: "assets/portrait.jpg",
  photoLabel: "|thinh⟩.jpg",
  email: "nguyencongt@vcu.edu",
  github: "https://github.com/hydrogen1999",
  orcid: "https://orcid.org/0009-0008-0525-0101",
  linkedin: "https://www.linkedin.com/in/thinhnguyencongphd",
  scholar: "", // Google Scholar URL, optional
  cv: "", // e.g. "assets/cv.pdf" after adding the file to site/assets/

  interests: [
    {
      title: "Quantum annealing",
      text: "Hardware-aware compilation and parameter setting for annealers, from logical Ising models to physical qubits.",
    },
    {
      title: "Ising & QUBO optimization",
      text: "Formulations and scalable solvers for large-scale Ising ground-state and constrained QUBO problems.",
    },
    {
      title: "Learning for optimization",
      text: "Graph neural networks and generative models that guide combinatorial and quantum solvers.",
    },
  ],

  news: [
    {
      date: "2026.12",
      text: "**MOSAIC-Q** accepted to the **AAAI 2027 Main Technical Track** (13.2% overall acceptance rate).",
      url: "https://openreview.net/forum?id=Ev2FlBkRFS",
    },
    {
      date: "2026.09",
      text: "**Differentiable Spectral Normalization for Large-Scale Ising Optimization** published at IJCAI 2026.",
      url: "https://doi.org/10.24963/ijcai.2026/258",
    },
    {
      date: "2026.08",
      text: "Presented DSN at **IJCAI 2026** (talk + poster), supported by a VCU Department of Computer Science travel award.",
    },
    {
      date: "2026.07",
      text: "Presented the poster **Quantum-Ready Image Segmentation for Image Forgery Localization** at DFRWS USA 2026.",
      url: "assets/dfrws-2026-poster.pdf",
    },
    {
      date: "2026.01",
      text: "Started my PhD in Computer Science at Virginia Commonwealth University.",
    },
    {
      date: "2024.09",
      text: "Joined **HySonLab** (University of Alabama at Birmingham) as a remote researcher.",
    },
    {
      date: "2024.06",
      text: "Completed my M.Sc. in Mathematics and Informatics at Hanoi University of Science and Technology.",
    },
    {
      date: "2023.07",
      text: "Seminar talk **Blockchain and Federated Learning** at the Faculty of Mathematics and Informatics, HUST.",
      url: "https://fami.hust.edu.vn/lich-seminar/blockchain-and-federated-learning/",
    },
    {
      date: "2022.05",
      text: "Seminar talk **Consensus Mechanism and the Classification of Blockchain Networks** at the Faculty of Mathematics and Informatics, HUST.",
      url: "https://fami.hust.edu.vn/lich-seminar/consensus-mechanism-and-the-classification-of-blockchain-networks/",
    },
  ],

  publications: [
    {
      id: "mosaic-q",
      abstract: "A quantum annealing service receives a physical Ising Hamiltonian that encodes the client's optimization problem. We show that this submission can reveal logical and application structure even when the client's compilation maps remain private. Our approach exploits two sources of evidence: hardware connectivity constrains which qubits can represent one variable, while application encodings create coefficient and interaction patterns among variables belonging to the same asset or pixel. MOSAIC-Q infers the hidden chain and entity mappings with two graph neural networks. The first identifies qubit chains representing logical variables; the second groups those variables into entities and predicts their roles. Given the hardware graph and formulation family, the attack requires neither sampled solutions nor quantum processing unit (QPU) queries. Across graph, portfolio, and image formulations, recovery accuracy at the largest tested sizes is 89.4–95.4%, with coverage of at least 95.8%. A chain model trained on Pegasus also recovers chains on ideal Zephyr graphs without retraining. Our analysis distinguishes conditions for chain integrity from conditions for reconstruction privacy. With the strongest tested coefficient noise, portfolio grouping retains 0.832 adjusted mutual information, while the client's decoded QPU samples have a mean optimality gap of 54.20%.",
      authors: [
        { name: "Thinh Nguyen-Cong", self: true },
        { name: "Thang N. Dinh", url: "https://thang-dinh.github.io/" },
      ],
      title: "MOSAIC-Q: Hardware-Aware Inference Attacks on Optimization Instances in Quantum Clouds",
      venue: "AAAI 2027 · Main Technical Track · Accepted",
      links: {
        OpenReview: "https://openreview.net/forum?id=Ev2FlBkRFS",
      },
    },
    {
      id: "dsn",
      abstract: "Spectral relaxation is widely used for large-scale combinatorial optimization due to its computational efficiency. Yet its effectiveness depends critically on the choice of graph normalization, a design decision typically made heuristically. Here, we show that normalization can be treated as a continuous optimization variable rather than a fixed preprocessing choice. Our method, Differentiable Spectral Normalization (DSN), parameterizes the spectral relaxation through a diagonal metric and maximizes the resulting lower bound via projected gradient ascent. Exact gradients are obtained through the Hellmann-Feynman theorem using only the principal eigenpair, maintaining linear complexity per iteration. On benchmark instances ranging from 10³ to 8.4 × 10⁶ nodes, DSN improves solution quality by 3–15% over static spectral methods. Its performance comes within 1–3% of state-of-the-art metaheuristics, such as simulated annealing, at up to 190× lower computational cost on large-scale instances. These results suggest that learning problem-specific relaxation geometry can substantially close the gap between spectral scalability and metaheuristic solution quality.",
      authors: [{ name: "Thinh Nguyen-Cong", self: true }, { name: "Thang N. Dinh", url: "https://thang-dinh.github.io/" }],
      title: "Differentiable Spectral Normalization for Large-Scale Ising Optimization",
      venue: "IJCAI 2026 · pp. 2319–2327",
      links: {
        DOI: "https://doi.org/10.24963/ijcai.2026/258",
        Code: "https://github.com/hydrogen1999/dsn-ising",
      },
      bibtex: `@inproceedings{nguyencong2026dsn,
  title     = {Differentiable Spectral Normalization for Large-Scale Ising Optimization},
  author    = {Nguyen-Cong, Thinh and Dinh, Thang N.},
  booktitle = {Proceedings of the Thirty-Fifth International Joint Conference on Artificial Intelligence, {IJCAI-26}},
  publisher = {International Joint Conferences on Artificial Intelligence Organization},
  pages     = {2319--2327},
  year      = {2026},
  doi       = {10.24963/ijcai.2026/258}
}`,
    },
    {
      id: "dfrws-image-forgery",
      // The final poster has a Key Takeaway rather than a separate abstract.
      summary: "We cast image forgery localization as a QUBO and solve it as an exact, quantum-ready graph cut. A patch-based decomposition scales it, and a training-free JPEG-ghost cue seeds it automatically. The method reaches 0.52 mean IoU on AutoSplice and 0.77 on CASIA v2.0.",
      authors: [
        { name: "Thinh Nguyen-Cong", self: true },
        { name: "Sanskriti Gyawali", url: "https://www.linkedin.com/in/sanskritigyawali" },
        { name: "Thang N. Dinh", url: "https://thang-dinh.github.io/" },
      ],
      title: "Quantum-Ready Image Segmentation for Image Forgery Localization",
      venue: "DFRWS USA 2026 · Poster",
      links: {
        Poster: "assets/dfrws-2026-poster.pdf",
        Code: "https://github.com/hydrogen1999/qubo-partition",
      },
    },
    {
      id: "layer2-documents",
      abstract: "Data holds immense significance within any information system. In traditional setups, data typically funnels into a central server for processing and storage, rendering the entire system reliant on this singular point. The ongoing digitalization trend, particularly accelerated by the global pandemic, has ushered in many transformative shifts in various operational aspects, including the validation, storage, and electronic signing of many documents. This surge in digital transactions has amplified both the data storage requirements and the volume of data traversing the Internet, thereby heightening the potential risks associated with fraud and document tampering. Consequently, an imperative need for a robust and secure document management system arises. Blockchain technology emerges as an innovative solution poised to address these challenges. In this study, we explore the compelling advantages that Blockchain technology offers to the realm of digital document storage, culminating in the development of a secure, web-based solution for document storage and processing.",
      authors: [
        { name: "Thinh Nguyen-Cong", self: true },
        { name: "Ngoc C. Lê", url: "https://scholar.google.com/citations?user=U7NA72oAAAAJ&hl=en" },
      ],
      title:
        "Utilizing Layer-2 Blockchain and IPFS Innovations for Establishing a Robust System for Secure Document Signing and Management",
      venue: "JST: Smart Systems and Devices, 34(2), 44–53, 2024",
      links: {
        DOI: "https://doi.org/10.51316/jst.174.ssad.2024.34.2.6",
      },
      bibtex: `@article{nguyencong2024layer2,
  title   = {Utilizing Layer-2 Blockchain and IPFS Innovations for Establishing a Robust System for Secure Document Signing and Management},
  author  = {Nguyen-Cong, Thinh and Lê, Ngoc C.},
  journal = {JST: Smart Systems and Devices},
  volume  = {34},
  number  = {2},
  pages   = {44--53},
  year    = {2024},
  doi     = {10.51316/jst.174.ssad.2024.34.2.6}
}`,
    },
    {
      id: "food-traceability",
      abstract: "Ensuring food safety is always a top concern, particularly amidst challenges such as pollution, pesticide use, and industrial impact on the food supply. Contaminated food not only poses health risks but also fuels consumer anxiety and impacts market dynamics. Although various traceability systems have been adopted to uphold food quality standards throughout the supply chain, the complexity of supply chains limits scalability and transparency. Blockchain emerges as a potent solution, offering attributes such as data transparency, verifiability, immutability, nonrepudiability, and security. This research proposes a comprehensive model for a robust Blockchain-based food traceability system. Its primary aim is to provide an overview of Blockchain technology and emphasize the benefits of using Blockchain for traceability.",
      authors: [
        { name: "Thinh Nguyen-Cong", self: true },
        { name: "Ngoc C. Lê", url: "https://scholar.google.com/citations?user=U7NA72oAAAAJ&hl=en" },
      ],
      title: "Utilizing Blockchain Technology for Enhancing Food Traceability",
      venue: "Vietnam Trade and Industry Review, vol. 3, pp. 312–318, 2024",
      links: {
        Paper: "https://drive.google.com/file/d/1YS9aFc2ne2rHuTPzivTnzOsXIeQxNxpt/view",
      },
      bibtex: `@article{nguyencong2024traceability,
  title   = {Utilizing Blockchain Technology for Enhancing Food Traceability},
  author  = {Nguyen-Cong, Thinh and Lê, Ngoc C.},
  journal = {Vietnam Trade and Industry Review},
  volume  = {3},
  pages   = {312--318},
  month   = feb,
  year    = {2024},
  issn    = {0866-7756}
}`,
    },
  ],

  // Published projects inherit their title, abstract/summary, and links above.
  // kind: "quantum" | "ai" | "blockchain" (drives the filter buttons)
  projects: [
    {
      publication: "mosaic-q",
      kind: "quantum",
      where: "AAAI 2027 · Accepted · VCU",
      date: "2026",
      tags: ["Quantum annealing", "Privacy", "Ising/QUBO"],
    },
    {
      publication: "dsn",
      kind: "quantum",
      where: "IJCAI 2026 · VCU",
      date: "2026",
      tags: ["Ising", "spectral methods", "CuPy"],
    },
    {
      publication: "dfrws-image-forgery",
      kind: "quantum",
      where: "DFRWS USA 2026 · Poster · VCU",
      date: "2026",
      tags: ["QUBO", "simulated annealing", "D-Wave Ocean"],
    },
    {
      kind: "ai",
      title: "LLM-based investment advisor",
      where: "Grooo International",
      date: "2024 → 2025",
      text: "Hybrid agent-based assistant built on an open-source mixture-of-experts LLM, with retrieval-augmented generation over live market data and ReAct-style tool use, fine-tuned for Vietnamese financial language.",
      tags: ["LLM agents", "RAG", "ReAct"],
      links: {},
    },
    {
      kind: "ai",
      title: "AI Insight: multi-factor stock screening",
      where: "Grooo International",
      date: "2024 → 2025",
      text: "Real-time screening that combines quantitative, technical and cash-flow factors with NLP news sentiment; graph neural networks model inter-stock relationships and a GraphRAG pipeline answers questions over the financial knowledge graph.",
      tags: ["GNN", "GraphRAG", "NLP"],
      links: {},
    },
    {
      kind: "ai",
      title: "Document AI: OCR & key information extraction",
      where: "Grooo International",
      date: "2021 → 2024",
      text: "Pipelines for invoices, ID cards and business cards: DBNet text detection, SVTR/SPADE recognition and extraction, LayoutLMv3 for layout-aware entity extraction, and a fine-tuned PhoBERT for Vietnamese NER.",
      tags: ["OCR", "LayoutLMv3", "PhoBERT"],
      links: {},
    },
    {
      publication: "layer2-documents",
      kind: "blockchain",
      where: "HUST",
      date: "2023",
      tags: ["Polygon", "IPFS", "Solidity"],
    },
    {
      publication: "food-traceability",
      kind: "blockchain",
      where: "HUST · B.Sc. thesis",
      date: "2020 → 2022",
      tags: ["Hyperledger Fabric", "Go chaincode"],
    },
  ],

  education: [
    {
      institution: "Virginia Commonwealth University",
      degree: "Ph.D. in Computer Science",
      date: "2026.01 → now",
      detail: "Quantum optimization",
      people: [{ role: "Advisor", name: "Prof. Thang N. Dinh", url: "https://thang-dinh.github.io/" }],
    },
    {
      institution: "Hanoi University of Science and Technology",
      degree: "M.Sc. in Mathematics and Informatics",
      date: "2022.12 → 2024.06",
      detail: "Thesis: Blockchain technology and its applications in some specific problems",
      people: [
        { role: "Advisor", name: "Prof. Ngoc C. Lê", url: "https://scholar.google.com/citations?user=U7NA72oAAAAJ&hl=en" },
      ],
    },
    {
      institution: "Hanoi University of Science and Technology",
      degree: "B.Sc. in Mathematics and Informatics · Talent Program",
      date: "2017.08 → 2022.04",
      detail: "Thesis: Applying blockchain technology in food traceability",
      people: [
        { role: "Advisor", name: "Prof. Ngoc C. Lê", url: "https://scholar.google.com/citations?user=U7NA72oAAAAJ&hl=en" },
      ],
    },
  ],

  experience: [
    {
      title: "Graduate Assistant",
      institution: "Department of Computer Science, Virginia Commonwealth University",
      date: "2026.01 → now",
    },
    {
      title: "Graduate Researcher (remote)",
      institution: "HySonLab, University of Alabama at Birmingham",
      date: "2024.09 → 2026.04",
      people: [
        {
          role: "PI",
          name: "Prof. Truong-Son Hy",
          url: "https://www.uab.edu/cas/computerscience/people/faculty-directory/faculty/truong-son-hy",
        },
      ],
    },
    {
      title: "Head of R&D · AI Researcher",
      institution: "Grooo International JSC., Hanoi",
      date: "2021.03 → 2025.11",
      detail: "AI research intern (2021) → AI researcher (2021–2023) → head of the R&D department (2023–2025)",
    },
    {
      title: "Undergraduate & Graduate Researcher",
      institution: "Faculty of Mathematics and Informatics, Hanoi University of Science and Technology",
      date: "2020.06 → 2024.07",
      people: [
        { role: "Advisor", name: "Prof. Ngoc C. Lê", url: "https://scholar.google.com/citations?user=U7NA72oAAAAJ&hl=en" },
      ],
    },
    {
      title: "AI Research Intern",
      institution: "iCOMM Media & Tech JSC., Hanoi",
      date: "2019.11 → 2020.03",
    },
  ],

  honors: [
    {
      title: "Departmental Travel Award, IJCAI 2026",
      institution: "Department of Computer Science, Virginia Commonwealth University · oral presentation and poster",
      year: "2026.08",
    },
    {
      title: "Study Encouragement Scholarship",
      institution: "Hanoi University of Science and Technology",
      year: "2021 → 2022",
    },
  ],
};

// Keep publication-linked projects in sync without maintaining duplicate prose.
window.PROFILE.projects = window.PROFILE.projects.map((project) => {
  if (!project.publication) return project;
  const publication = window.PROFILE.publications.find((item) => item.id === project.publication);
  if (!publication) throw new Error("Unknown publication: " + project.publication);
  return {
    ...project,
    title: publication.title,
    text: publication.abstract || publication.summary || "",
    links: publication.links,
  };
});
