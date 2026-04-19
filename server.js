import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const knowledgeBase = [
  {
    questions: [
      "what services do you offer",
      "what services",
      "services",
      "what do you offer",
      "what can you do"
    ],
    answer:
      "We offer Design and Build services, comprehensive Architectural and Engineering design, Project Management, and Cost Estimation."
  },
  {
    questions: [
      "do you handle both design and construction",
      "design and construction",
      "do you do both design and build",
      "do you do design build"
    ],
    answer:
      "Yes, we provide both design and construction services for a complete project solution."
  },
  {
    questions: [
      "where are you located",
      "location",
      "address",
      "where is your office",
      "where are you based"
    ],
    answer:
      "We are based in Lipa City, Batangas, but we handle projects anywhere in the Philippines. We also offer architectural and engineering design services globally."
  },
  {
    questions: [
      "do you accept projects outside batangas",
      "outside batangas",
      "do you accept projects nationwide",
      "can you handle projects outside batangas"
    ],
    answer:
      "Yes, we accommodate projects nationwide."
  },
  {
    questions: [
      "how can i start a project with you",
      "how do i start",
      "how can we start",
      "how to start a project"
    ],
    answer:
      "You may call us at +63 977 142 3050 or email caribbeanconstruction20@gmail.com so we can discuss your project requirements."
  },
  {
    questions: [
      "how much is the construction cost per sqm",
      "cost per sqm",
      "construction cost per sqm",
      "price per sqm",
      "how much per square meter"
    ],
    answer:
      "As a rough guide, construction cost ranges from ₱30,000–₱35,000 per sqm for standard finish, ₱36,000–₱45,000 for elegant finish, and ₱46,000–₱60,000 for luxury finish. However, we prefer detailed itemized estimates to ensure accuracy and transparency."
  },
  {
    questions: [
      "can you give me a rough estimate for my house",
      "rough estimate",
      "estimate for my house",
      "can you estimate my house",
      "house estimate"
    ],
    answer:
      "Yes, we can provide a realistic estimate based on your requirements. We take time to prepare accurate costing to help you plan properly."
  },
  {
    questions: [
      "what factors affect the total construction cost",
      "what affects the cost",
      "why does construction cost change",
      "what affects total cost"
    ],
    answer:
      "Costs are affected by materials, design complexity, site conditions, preliminaries, contingencies, and additional works not included in the initial scope."
  },
  {
    questions: [
      "do you offer cost estimation before construction",
      "cost estimation before construction",
      "do you estimate before building",
      "pre construction estimate"
    ],
    answer:
      "Yes, we always provide cost estimation before construction so clients clearly understand the budget needed."
  },
  {
    questions: [
      "can you work within my budget",
      "work within budget",
      "can you design within my budget",
      "budget friendly"
    ],
    answer:
      "Yes, we design based on your budget and will guide you honestly if adjustments are needed to keep the project realistic."
  },
  {
    questions: [
      "do you provide architectural plans and design",
      "architectural plans",
      "architectural design",
      "do you provide plans"
    ],
    answer:
      "Yes, we provide complete architectural and engineering plans, tailored to your project requirements."
  },
  {
    questions: [
      "can you customize the design based on my needs",
      "customize the design",
      "custom design",
      "can you adjust the design"
    ],
    answer:
      "Yes, all our designs are customized based on your preferences, lifestyle, and budget."
  },
  {
    questions: [
      "do you also do 3d perspectives or renderings",
      "3d perspectives",
      "renderings",
      "3d render",
      "3d design"
    ],
    answer:
      "Yes, we provide 3D perspectives and renderings to help you visualize the project before construction."
  },
  {
    questions: [
      "can you revise the design if i request changes",
      "design revisions",
      "can you revise the design",
      "can i request changes"
    ],
    answer:
      "Yes, revisions are part of the design process to ensure the final output meets your expectations."
  },
  {
    questions: [
      "how long does the design process take",
      "design process duration",
      "how long is the design",
      "how many months for design"
    ],
    answer:
      "The design process usually takes around 2–3 months, depending on project complexity, revisions, and client availability."
  },
  {
    questions: [
      "how long will it take to build a house",
      "construction duration",
      "how long to build a house",
      "building timeline"
    ],
    answer:
      "Construction duration depends on the project size, scope of work, and site conditions."
  },
  {
    questions: [
      "do you handle permits and documents",
      "building permit",
      "permits",
      "documents",
      "permit processing"
    ],
    answer:
      "Yes, we assist with building permits and liaison services to ensure compliance."
  },
  {
    questions: [
      "how do you ensure quality construction",
      "quality construction",
      "how do you ensure quality",
      "quality control"
    ],
    answer:
      "We maintain strict supervision and implement proper quality management throughout the project."
  },
  {
    questions: [
      "do you have a project manager on site",
      "project manager",
      "site manager",
      "who manages the site"
    ],
    answer:
      "Yes, we assign a project manager to oversee and coordinate site operations."
  },
  {
    questions: [
      "how do you update clients during construction",
      "construction updates",
      "client updates",
      "how do i get updates"
    ],
    answer:
      "We provide regular updates through site photos, progress reports, and scheduled activities."
  },
  {
    questions: [
      "what types of projects do you handle",
      "project types",
      "what projects do you handle",
      "what kind of projects"
    ],
    answer:
      "We handle both residential and commercial projects."
  },
  {
    questions: [
      "do you do renovations or improvements",
      "renovation",
      "improvements",
      "remodeling",
      "renovate"
    ],
    answer:
      "Yes, we also handle renovation and improvement projects."
  },
  {
    questions: [
      "can you build on sloped or difficult terrain",
      "sloped terrain",
      "difficult terrain",
      "can you build on a slope"
    ],
    answer:
      "Yes, this is one of our specialties."
  },
  {
    questions: [
      "do you handle residential and commercial projects",
      "residential and commercial",
      "both residential and commercial"
    ],
    answer:
      "Yes, we handle both."
  },
  {
    questions: [
      "can you tell me about your previous projects",
      "previous projects",
      "past projects",
      "portfolio"
    ],
    answer:
      "Many of our projects are for foreign clients retiring in the Philippines, so we are familiar with international standards."
  },
  {
    questions: [
      "what is your featured residential project",
      "featured project",
      "featured residential project",
      "project 1"
    ],
    answer:
      "One of our featured projects is the American-Inspired Residence with Mediterranean Accents located in Mabini, Batangas."
  },
  {
    questions: [
      "what design style do you usually follow",
      "design style",
      "architectural style",
      "what style do you do"
    ],
    answer:
      "We can adapt to any architectural style based on your preference and project requirements."
  },
  {
    questions: [
      "do you adjust designs based on climate",
      "climate responsive design",
      "design based on climate",
      "do you consider climate"
    ],
    answer:
      "Yes, we consider climate, site conditions, and functionality to ensure efficient and comfortable design."
  },
  {
    questions: [
      "how can i contact you directly",
      "contact you directly",
      "contact number",
      "phone number",
      "how can i contact you"
    ],
    answer:
      "You may contact us via call, WhatsApp, or Viber at +63 977 142 3050."
  },
  {
    questions: [
      "can i schedule a meeting or consultation",
      "schedule a meeting",
      "book a consultation",
      "consultation meeting"
    ],
    answer:
      "Yes, just let us know your availability and we will arrange a schedule."
  },
  {
    questions: [
      "do you offer free consultation",
      "free consultation",
      "is consultation free"
    ],
    answer:
      "Yes, we offer free initial consultation."
  },
  {
    questions: [
      "what do you need from me to start",
      "requirements to start",
      "what do you need to start",
      "how to begin"
    ],
    answer:
      "We will need your project brief, including your requirements, budget, and preferred design."
  },
  {
    questions: [
      "why should i choose your company",
      "why choose you",
      "why choose caribbean construction",
      "why your company"
    ],
    answer:
      "We focus on proper construction practices, transparency, and delivering practical, well-built projects tailored to your needs."
  },
  {
    questions: [
      "what makes your construction different from others",
      "what makes you different",
      "difference from others",
      "why are you different"
    ],
    answer:
      "We emphasize proper planning, detailed estimation, and strong coordination between design and construction to avoid costly mistakes."
  },
  {
    questions: [
      "how do you make sure the project stays on budget",
      "stay on budget",
      "keep within budget",
      "project budget control"
    ],
    answer:
      "We provide detailed estimates, proper planning, and continuous coordination to keep the project aligned with your budget."
  },
  {
    questions: [
      "can you help me avoid construction mistakes",
      "avoid construction mistakes",
      "construction mistakes",
      "avoid problems during construction"
    ],
    answer:
      "Yes, we analyze the project early and anticipate possible issues so we can provide solutions before problems occur."
  }
];

function normalizeText(text) {
  return text.toLowerCase().trim();
}

function getReply(message) {
  const text = normalizeText(message);

  let bestMatch = null;
  let bestScore = 0;

  for (const item of knowledgeBase) {
    let score = 0;

    for (const question of item.questions) {
      const keywords = question.toLowerCase().split(" ");

      for (const keyword of keywords) {
        if (keyword.length > 2 && text.includes(keyword)) {
          score++;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch) {
    return bestMatch.answer;
  }

  return "Thank you for your message. I can help answer questions about our services, design, construction, project types, pricing guide, and how to start your project with Caribbean Construction.";
}

app.post("/api/chat", (req, res) => {
  try {
    const { message } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required." });
    }

    const reply = getReply(message);
    return res.json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    return res.status(500).json({
      error: "The assistant is temporarily unavailable."
    });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});