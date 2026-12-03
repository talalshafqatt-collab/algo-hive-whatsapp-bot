
const services = [
  "Website Development",
  "E-commerce Development",
  "Mobile App Development",
  "Custom Software Development",
  "UI/UX Design",
  "Digital Solutions",
];

export function getBotReply(message) {
  const text = String(message || "")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ");

  if (!text) {
    return {
      intent: "empty",
      reply: "Please type a message so I can help you. 😊",
    };
  }

  // Greetings
  if (
    /^(hi|hello|hey|salam|assalamualaikum|aoa|good morning|good afternoon|good evening)$/.test(text)
  ) {
    return {
      intent: "greeting",
      reply:
        "Assalam-o-Alaikum! 👋 Welcome to Algo Hive!\n\nWe help businesses turn ideas into digital solutions.\n\nHow can we help you today?\n\n1. Our Services\n2. Pricing & Quotes\n3. Website Development\n4. Mobile App Development\n5. Contact Our Team\n\nReply with a number or ask your question.",
    };
  }

  // Services
  if (
    /\b(service|services|what do you offer|what do you do|offerings)\b/.test(text)
  ) {
    return {
      intent: "services",
      reply:
        "Here are the services offered by Algo Hive:\n\n" +
        services.map((service, index) => `${index + 1}. ${service}`).join("\n") +
        "\n\nWhich service are you interested in?",
    };
  }

  // Pricing
  if (
    /\b(price|pricing|cost|charges|budget|quote|quotation|how much|rate)\b/.test(text)
  ) {
    return {
      intent: "pricing",
      reply:
        "Thank you for your interest in Algo Hive! 💚\n\nOur project prices depend on your requirements, features and complexity.\n\nPlease tell us:\n1. What do you want to develop?\n2. What features do you need?\n3. What is your estimated budget?\n\nOur team can then prepare a suitable quotation.",
    };
  }

  // Website development
  if (
    /\b(website|web site|web development|web application|ecommerce|e commerce|online store)\b/.test(text)
  ) {
    return {
      intent: "website",
      reply:
        "Great! 🌐 Algo Hive can help with website development.\n\nWe can discuss business websites, e-commerce stores and custom web applications.\n\nPlease tell us:\n1. What is your business about?\n2. What type of website do you need?\n3. Do you have any example websites?",
    };
  }

  // Mobile applications
  if (
    /\b(mobile app|android|ios|iphone app|application development|mobile application)\b/.test(text)
  ) {
    return {
      intent: "mobile_app",
      reply:
        "Excellent! 📱 We can discuss your mobile application project.\n\nPlease tell us:\n1. Is it an Android app, iOS app, or both?\n2. What will the app do?\n3. What features do you need?\n\nWe'll help you plan the next steps.",
    };
  }

  // Software development
  if (
    /\b(software|custom software|management system|crm|erp|automation)\b/.test(text)
  ) {
    return {
      intent: "software",
      reply:
        "Thanks for considering Algo Hive! 💻\n\nWe can discuss custom software and business automation solutions.\n\nPlease describe the problem you want your software to solve.",
    };
  }

  // Human support
  if (
    /\b(human|agent|team|support|contact|representative|person|talk to someone)\b/.test(text)
  ) {
    return {
      intent: "human_support",
      reply:
        "Of course! 🤝 We'd be happy to connect you with the Algo Hive team.\n\nPlease share your name and a short description of your project.\n\nThis demo chatbot cannot transfer a live conversation yet, but we can add human handover functionality later.",
    };
  }

  // Portfolio
  if (
    /\b(portfolio|projects|previous work|examples|work samples)\b/.test(text)
  ) {
    return {
      intent: "portfolio",
      reply:
        "We'd love to show you our work! 🎨\n\nPlease tell us which type of project you'd like to see: websites, mobile applications or custom software.\n\nOur portfolio information can be added to the chatbot as we build it.",
    };
  }

  // Thanks
  if (/\b(thanks|thank you|shukriya|jazakallah)\b/.test(text)) {
    return {
      intent: "thanks",
      reply:
        "You're very welcome! 😊 Thank you for contacting Algo Hive. We're happy to help!",
    };
  }

  // Default response
  return {
    intent: "unknown",
    reply:
      "Thank you for contacting Algo Hive! 💚\n\nI'd love to help you.\n\nYou can ask me about:\n• Our services\n• Website development\n• Mobile applications\n• Software development\n• Pricing and quotations\n• Human support\n\nPlease tell me what you need.",
  };
}
