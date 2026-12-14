"use strict";

(() => {
  const root = document.getElementById("laura-ai");
  if (!root) return;

  const config = window.LAURA_AI_CONFIG || {};
  const launcher = document.getElementById("laura-ai-launcher");
  const panel = document.getElementById("laura-ai-panel");
  const log = document.getElementById("laura-ai-log");
  const welcome = document.getElementById("laura-ai-welcome");
  const messagesContainer = document.getElementById("laura-ai-messages");
  const status = document.getElementById("laura-ai-status");
  const captchaContainer = document.getElementById("laura-ai-captcha");
  const form = document.getElementById("laura-ai-form");
  const input = document.getElementById("laura-ai-input");
  const sendButton = document.getElementById("laura-ai-send");
  const suggestions = document.getElementById("laura-ai-suggestions");
  const strings = {
    es: {
      launcher: "Conversa conmigo",
      subtitle: "Asistente profesional",
      reset: "Reiniciar conversación",
      minimize: "Minimizar conversación",
      close: "Cerrar asistente",
      welcome: "Hola, soy Laura Alfonso. Puedes preguntarme sobre mi trayectoria, experiencia, tecnologías o proyectos.",
      suggestionIntro: "Puedes empezar con:",
      inputLabel: "Escribe una pregunta",
      inputPlaceholder: "Escribe tu pregunta…",
      send: "Enviar pregunta",
      captchaLabel: "Verificación de seguridad",
      suggestions: [
        "Analizar una vacante",
        "Generar CV personalizado",
        "Habilidades técnicas",
        "Experiencia móvil",
        "Frontend y backend",
        "Liderazgo",
        "Contactar a Laura"
      ],
      questions: [
        "Analizar una vacante. Pega aquí los requisitos del puesto.",
        "Generar CV general",
        "¿Qué habilidades técnicas tiene Laura?",
        "Conocer experiencia en desarrollo móvil",
        "Consultar experiencia frontend y backend",
        "Conocer experiencia en liderazgo",
        "Contactar a Laura"
      ],
      configure: "El asistente necesita configurar una clave pública de Turnstile para activarse. No pegues aquí una clave secreta.",
      captchaLoading: "Cargando la verificación de seguridad…",
      captchaError: "No se pudo cargar la verificación. Comprueba tu conexión y vuelve a abrir el asistente.",
      captchaRequired: "Completa la verificación de seguridad antes de enviar tu pregunta.",
      tooShort: "Escribe una pregunta de al menos 2 caracteres.",
      tooLong: "La pregunta no puede superar los 6000 caracteres.",
      thinking: "Laura AI está preparando una respuesta…",
      networkError: "No se pudo conectar con el asistente. Comprueba tu conexión e inténtalo de nuevo.",
      timeout: "La respuesta está tardando demasiado. Inténtalo de nuevo en un momento.",
      errors: {
        rate_limited: "Se alcanzó el límite temporal de solicitudes. Espera un minuto e inténtalo de nuevo.",
        quota_exceeded: "El servicio de IA alcanzó su cuota gratuita temporal. Inténtalo más tarde.",
        turnstile_failed: "La verificación no pudo validarse. Vuelve a intentarlo.",
        turnstile_unavailable: "La verificación de seguridad no está disponible ahora. Inténtalo más tarde.",
        invalid_request: "No se pudo validar la pregunta. Revísala e inténtalo de nuevo.",
        prompt_rejected: "Puedo ayudar con preguntas sobre el perfil profesional de Laura.",
        service_unavailable: "El asistente no está configurado o disponible por el momento.",
        knowledge_unavailable: "No se pudo cargar la información profesional. Inténtalo más tarde.",
        ai_unavailable: "El servicio de IA no está disponible por el momento.",
        upstream_error: "El servicio de IA respondió con un error. Inténtalo de nuevo más tarde."
      }
    },
    en: {
      launcher: "Chat with me",
      subtitle: "Professional assistant",
      reset: "Restart conversation",
      minimize: "Minimize conversation",
      close: "Close assistant",
      welcome: "Hi, I’m Laura Alfonso. Ask me about my professional background, experience, technologies, or projects.",
      suggestionIntro: "You can start with:",
      inputLabel: "Write a question",
      inputPlaceholder: "Write your question…",
      send: "Send question",
      captchaLabel: "Security verification",
      suggestions: [
        "Analyze a vacancy",
        "Generate personalized resume",
        "Technical skills",
        "Mobile experience",
        "Frontend and backend",
        "Leadership",
        "Contact Laura"
      ],
      questions: [
        "Analyze a vacancy. Paste the role requirements here.",
        "Generate general resume",
        "What technical skills does Laura have?",
        "Learn about mobile development experience",
        "Consult frontend and backend experience",
        "Learn about leadership experience",
        "Contact Laura"
      ],
      configure: "A public Turnstile sitekey must be configured to enable the assistant. Never paste a secret key here.",
      captchaLoading: "Loading security verification…",
      captchaError: "Security verification could not load. Check your connection and reopen the assistant.",
      captchaRequired: "Complete security verification before sending your question.",
      tooShort: "Enter a question with at least 2 characters.",
      tooLong: "The question cannot exceed 6,000 characters.",
      thinking: "Laura AI is preparing an answer…",
      networkError: "Could not connect to the assistant. Check your connection and try again.",
      timeout: "The response is taking too long. Please try again shortly.",
      errors: {
        rate_limited: "The temporary request limit was reached. Wait a minute and try again.",
        quota_exceeded: "The AI service has temporarily reached its free quota. Please try again later.",
        turnstile_failed: "Security verification could not be validated. Please try again.",
        turnstile_unavailable: "Security verification is unavailable right now. Please try again later.",
        invalid_request: "The question could not be validated. Review it and try again.",
        prompt_rejected: "I can help with questions about Laura’s professional profile.",
        service_unavailable: "The assistant is not configured or available right now.",
        knowledge_unavailable: "Professional information could not be loaded. Please try again later.",
        ai_unavailable: "The AI service is unavailable right now.",
        upstream_error: "The AI service returned an error. Please try again later."
      }
    }
  };
  const approvedLinks = new Set([
    "https://lauraac.github.io/PortafolioLau14/",
    "https://lauraac.github.io/PortafolioLau14/#contacto",
    "https://lauraac.github.io/PortafolioLau14/#proyectos",
    "https://lauraac.github.io/PortafolioLau14/#experiencia",
    "https://lauraac.github.io/PortafolioLau14/#formacion",
    "https://www.linkedin.com/in/laura-alfonso-974689107/",
    "https://github.com/lauraac",
    "mailto:lauraac140231@gmail.com",
    "mailto:laura-a-c@hotmail.com",
    "tel:+525534633490"
  ]);
  const MAX_QUESTION_LENGTH = 6000;
  const MAX_VISIBLE_REPLY = 700;
  let conversation = [];
  let sending = false;
  let captchaToken = "";
  let captchaWidgetId = null;
  let captchaLoadPromise = null;
  let language = document.documentElement.lang === "en" ? "en" : "es";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let recruiterState = {
    intention: null,
    role: null,
    technologies: [],
    description: null,
    relatedExperience: [],
    matches: [],
    pending: [],
    analysis: null,
    cvType: null,
    language
  };

  try {
    const storedState = sessionStorage.getItem("laura-ai-recruiter-state");
    if (storedState) recruiterState = { ...recruiterState, ...JSON.parse(storedState) };
  } catch {}

  function saveRecruiterState() {
    recruiterState.language = language;
    try { sessionStorage.setItem("laura-ai-recruiter-state", JSON.stringify(recruiterState)); } catch {}
  }

  function resetRecruiterState() {
    recruiterState = {
      intention: null,
      role: null,
      technologies: [],
      description: null,
      relatedExperience: [],
      matches: [],
      pending: [],
      analysis: null,
      cvType: null,
      language
    };
    latestAnalysis = null;
    try { sessionStorage.removeItem("laura-ai-recruiter-state"); } catch {}
  }

  function setStatus(message, state = "") {
    status.textContent = message;
    if (state) status.dataset.state = state;
    else delete status.dataset.state;
  }

  function updateLanguage() {
    language = document.documentElement.lang === "en" ? "en" : "es";
    const text = strings[language];
    root.querySelectorAll("[data-ai-label]").forEach((element) => {
      const key = element.dataset.aiLabel;
      if (text[key]) element.textContent = text[key];
    });
    const placeholderKey = input.dataset.aiPlaceholder;
    input.placeholder = text[placeholderKey];
    launcher.setAttribute("aria-label", language === "es"
      ? "Abrir Laura AI — Professional Assistant"
      : "Open Laura AI — Professional Assistant");
    root.querySelector('[data-ai-action="reset"]').setAttribute("aria-label", text.reset);
    root.querySelector('[data-ai-action="minimize"]').setAttribute("aria-label", text.minimize);
    root.querySelector('[data-ai-action="close"]').setAttribute("aria-label", text.close);
    sendButton.setAttribute("aria-label", text.send);
    captchaContainer.setAttribute("aria-label", text.captchaLabel);
    [...suggestions.querySelectorAll("button")].forEach((button, index) => {
      button.textContent = text.suggestions[index];
      button.dataset.question = text.questions[index];
    });
  }

  function setPanelOpen(open, { focusInput = false, focusLauncher = false } = {}) {
    panel.hidden = !open;
    panel.setAttribute("aria-hidden", String(!open));
    launcher.setAttribute("aria-expanded", String(open));
    if (open) {
      loadTurnstile();
      if (focusInput && !input.disabled) input.focus();
    } else if (focusLauncher) {
      launcher.focus();
    }
  }

  function scrollToLatest() {
    log.scrollTop = log.scrollHeight;
  }

  function addMessage(role, text, { animate = true } = {}) {
    const message = document.createElement("p");
    message.className = "laura-ai-message";
    message.dataset.role = role;
    if (!animate) message.style.animation = "none";
    message.textContent = text;
    messagesContainer.append(message);
    return message;
  }

  function renderSafeMessage(element, text) {
    const pattern = /\[([^\]\n]{1,120})\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+|tel:\+?[0-9][0-9\s-]*)\)/g;
    const fragment = document.createDocumentFragment();
    let cursor = 0;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > cursor) {
        fragment.append(document.createTextNode(text.slice(cursor, match.index)));
      }
      if (approvedLinks.has(match[2])) {
        const anchor = document.createElement("a");
        anchor.href = match[2];
        anchor.textContent = match[1];
        anchor.rel = "noopener noreferrer";
        if (match[2].startsWith("https://")) anchor.target = "_blank";
        fragment.append(anchor);
      } else {
        fragment.append(document.createTextNode(match[0]));
      }
      cursor = pattern.lastIndex;
    }
    if (cursor < text.length) fragment.append(document.createTextNode(text.slice(cursor)));
    element.replaceChildren(fragment);
  }

  function showTypingIndicator() {
    const indicator = document.createElement("p");
    indicator.className = "laura-ai-message laura-ai-typing";
    indicator.setAttribute("aria-label", strings[language].thinking);
    for (let index = 0; index < 3; index += 1) {
      indicator.append(document.createElement("span"));
    }
    messagesContainer.append(indicator);
    scrollToLatest();
    return indicator;
  }

  async function typeReply(element, reply) {
    if (reducedMotion.matches) {
      renderSafeMessage(element, reply);
      return;
    }
    log.setAttribute("aria-busy", "true");
    const step = Math.max(12, Math.ceil(reply.length / 72));
    for (let offset = 0; offset < reply.length; offset += step) {
      element.textContent = reply.slice(0, offset + step);
      scrollToLatest();
      await new Promise((resolve) => window.setTimeout(resolve, 16));
    }
    renderSafeMessage(element, reply);
    log.removeAttribute("aria-busy");
  }

  function resetCaptcha() {
    captchaToken = "";
    if (captchaWidgetId !== null && window.turnstile) {
      window.turnstile.reset(captchaWidgetId);
    }
  }

  function validConfig() {
    const hasSiteKey = /^[A-Za-z0-9_-]{20,64}$/.test(config.turnstileSiteKey || "");
    let workerUrl;
    try {
      workerUrl = new URL(config.workerUrl);
    } catch {
      return { valid: false, text: strings[language].configure };
    }
    const localWorker = ["localhost", "127.0.0.1"].includes(workerUrl.hostname);
    if (!["https:", ...(localWorker ? ["http:"] : [])].includes(workerUrl.protocol) || !workerUrl.host || !hasSiteKey) {
      return { valid: false, text: strings[language].configure };
    }
    return { valid: true, workerUrl };
  }

  function loadTurnstile() {
    const configResult = validConfig();
    if (!configResult.valid) {
      input.disabled = false;
      sendButton.disabled = true;
      setStatus(configResult.text, "info");
      return;
    }
    if (captchaWidgetId !== null || captchaLoadPromise) return;

    input.disabled = false;
    setStatus(strings[language].captchaLoading, "info");
    captchaLoadPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-laura-turnstile]');
      if (window.turnstile) {
        resolve();
        return;
      }
      if (existing) {
        existing.addEventListener("load", resolve, { once: true });
        existing.addEventListener("error", reject, { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.lauraTurnstile = "true";
      script.addEventListener("load", resolve, { once: true });
      script.addEventListener("error", reject, { once: true });
      document.head.append(script);
    }).then(() => new Promise((resolve, reject) => {
      if (!window.turnstile) {
        reject(new Error("Turnstile did not initialize."));
        return;
      }
      try {
        captchaWidgetId = window.turnstile.render(captchaContainer, {
          sitekey: config.turnstileSiteKey,
          theme: "dark",
          size: "flexible",
          appearance: "interaction-only",
          action: "chat",
          language,
          callback(token) {
            captchaToken = token;
            if (!sending) setStatus("");
          },
          "expired-callback"() {
            captchaToken = "";
          },
          "error-callback"() {
            captchaToken = "";
            setStatus(strings[language].captchaError, "error");
          }
        });
        setStatus("");
        resolve();
      } catch (error) {
        reject(error);
      }
    })).catch(() => {
      setStatus(strings[language].captchaError, "error");
    }).finally(() => {
      captchaLoadPromise = null;
    });
  }

  function errorMessage(code, statusCode) {
    if (strings[language].errors[code]) return strings[language].errors[code];
    if (statusCode === 429) return strings[language].errors.quota_exceeded;
    return strings[language].errors.ai_unavailable;
  }

  let vacancyKnowledge = null;
  let latestAnalysis = null;

  async function getVacancyKnowledge() {
    if (vacancyKnowledge) return vacancyKnowledge;
    const response = await fetch("assets/data/assistant-knowledge.json", { cache: "no-store" });
    if (!response.ok) throw new Error("knowledge_unavailable");
    vacancyKnowledge = await response.json();
    return vacancyKnowledge;
  }

  function isVacancyRequest(text) {
    const value = text.toLowerCase();
    const hasJobContext = /vacante|puesto|job description|hiring|reclut|required|requisitos|busco|necesito|contrat|candidate|position|rol para|role for|experience needed|experiencia requerida/.test(value);
    return hasJobContext;
  }

  function isSpecificExperienceQuestion(text) {
    const value = text.toLowerCase();
    return /¿?laura (tiene|ha trabajado|cuenta|usa|maneja)|does laura|what is laura|has laura|experiencia (con|en)|experience (with|in)|qué tecnologías|what technologies|proyecto|project|habilidades técnicas|technical skills/.test(value);
  }

  function isCvRequest(text) {
    return /\b(cv|curriculum|currículum|resume|résumé|hoja de vida)\b|quiero ver.*perfil|me interesa.*perfil|download.*resume|can i see.*resume|manda.*cv|mandame.*cv/i.test(text);
  }

  function isProfileRequest(text) {
    const value = normalizeRecruiterText(text);
    return detectedTechnologyAliases(value).length > 0 || /desarrollador|programador|developer|ingeniero|lider|leader|vacante|puesto|hiring|reclut/.test(value);
  }

  function titleCase(value) {
    return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  function safePdfText(value) {
    return String(value || "")
      .replace(/[ÁÀÄÂ]/g, "A").replace(/[ÉÈËÊ]/g, "E").replace(/[ÍÌÏÎ]/g, "I")
      .replace(/[ÓÒÖÔ]/g, "O").replace(/[ÚÙÜÛ]/g, "U").replace(/[áàäâ]/g, "a")
      .replace(/[éèëê]/g, "e").replace(/[íìïî]/g, "i").replace(/[óòöô]/g, "o")
      .replace(/[úùüû]/g, "u").replace(/[Ñ]/g, "N").replace(/[ñ]/g, "n")
      .replace(/[{}()[\]\\]/g, " ").replace(/[^\x20-\x7E]/g, " ");
  }

  function createTextPdf(lines, heading) {
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const chunks = [];
    let chunk = [];
    lines.forEach((line) => {
      const clean = safePdfText(line);
      const wrapped = clean.match(/.{1,86}(?:\s|$)|.{1,86}/g) || [""];
      wrapped.forEach((part) => {
        if (chunk.length >= 46) { chunks.push(chunk); chunk = []; }
        chunk.push(part.trimEnd());
      });
    });
    if (chunk.length) chunks.push(chunk);

    const objects = [
      null,
      "<< /Type /Catalog /Pages 2 0 R >>",
      null,
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"
    ];
    const pageIds = [];

    chunks.forEach((chunkLines) => {
      let stream = "BT\n/F2 15 Tf\n50 790 Td\n(" + safePdfText(heading).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)") + ") Tj\nET\n";
      let y = 758;
      chunkLines.forEach((line) => {
        const clean = safePdfText(line).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
        const font = /:$/.test(line) ? "/F2 9.5 Tf" : "/F1 9 Tf";
        stream += "BT\n" + font + "\n50 " + y + " Td\n(" + clean + ") Tj\nET\n";
        y -= 13;
      });
      const contentId = objects.length;
      objects.push("<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream");
      const pageId = objects.length;
      objects.push("PAGE_PLACEHOLDER");
      pageIds.push(pageId);
      objects[pageId] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pageWidth + " " + pageHeight + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + contentId + " 0 R >>";
    });

    objects[2] = "<< /Type /Pages /Kids [" + pageIds.map((id) => id + " 0 R").join(" ") + "] /Count " + pageIds.length + " >>";

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    for (let id = 1; id < objects.length; id += 1) {
      offsets[id] = pdf.length;
      pdf += id + " 0 obj\n" + objects[id] + "\nendobj\n";
    }
    const xrefOffset = pdf.length;
    pdf += "xref\n0 " + objects.length + "\n";
    pdf += "0000000000 65535 f \n";
    for (let id = 1; id < objects.length; id += 1) {
      pdf += String(offsets[id]).padStart(10, "0") + " 00000 n \n";
    }
    pdf += "trailer\n<< /Size " + objects.length + " /Root 1 0 R >>\nstartxref\n" + xrefOffset + "\n%%EOF";
    return new Blob([pdf], { type: "application/pdf" });
  }

  function downloadPdf(blob, filename) {
    if (!(blob instanceof Blob) || blob.type !== "application/pdf" || blob.size < 100) {
      throw new Error("invalid_pdf");
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    document.body.append(link);

    try {
      link.click();
      const openLink = document.createElement("a");
      openLink.href = url;
      openLink.target = "_blank";
      openLink.rel = "noopener";
      openLink.textContent = language === "es" ? "Abrir PDF / guardar copia" : "Open PDF / save copy";
      openLink.className = "laura-ai-pdf-fallback";
      openLink.style.display = "block";
      openLink.style.marginTop = "8px";
      messagesContainer.append(openLink);
    } finally {
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
    }
  }

  function dynamicCvFilename(analysis) {
    const role = (analysis?.roleName || "Software Developer").toLowerCase();
    let suffix = "Software_Developer";
    if (/android|kotlin|compose|mobile/.test(role)) suffix = "Android_Developer";
    else if (/frontend|angular|ux|ui|web/.test(role)) suffix = "Frontend_Developer";
    else if (/backend|python|django|node|server/.test(role)) suffix = "Backend_Developer";
    else if (/tech lead|líder tecnológico|leader|lead/.test(role)) suffix = "Tech_Lead";
    else if (/full stack|fullstack/.test(role)) suffix = "Full_Stack_Developer";
    else if (/react native/.test(role)) suffix = "React_Native_Developer";
    else if (/ai|inteligencia artificial/.test(role)) suffix = "AI_Developer";
    return "CV_Laura_Alfonso_" + suffix + ".pdf";
  }

  function normalizeRecruiterText(text) {
    return text.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/\bphyton\b|\bpit[oó]n\b|\bpyhton\b/g, "python")
      .replace(/kotlyn/g, "kotlin")
      .replace(/react[ -]?native|\brn\b/g, "react native")
      .replace(/chat[ -]?bot/g, "chatbot")
      .replace(/back[ -]?end/g, "backend")
      .replace(/front[ -]?end/g, "frontend")
      .replace(/android[ -]?developer/g, "android developer")
      .replace(/tech[ -]?lead|lider tecnico|liderazgo tecnologico/g, "tech lead")
      .replace(/ux[ /-]?ui|diseno de interfaces|diseno de aplicaciones/g, "ux ui")
      .replace(/[^a-z0-9+#./ -]/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  function levenshtein(a, b) {
    const rows = Array.from({ length: b.length + 1 }, (_, i) => [i]);
    for (let i = 0; i <= a.length; i += 1) rows[0][i] = i;
    for (let i = 1; i <= b.length; i += 1) {
      for (let j = 1; j <= a.length; j += 1) {
        rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (a[j - 1] === b[i - 1] ? 0 : 1));
      }
    }
    return rows[b.length][a.length];
  }

  function detectedTechnologyAliases(normalized) {
    const aliases = [
      ["Python", ["python", "phyton", "piton"]], ["Django", ["django"]], ["Docker", ["docker"]],
      ["Node.js", ["node js", "node.js", "node"]],       ["JavaScript", ["javascript"]],
      ["TypeScript", ["typescript"]], ["Angular", ["angular"]], ["Kotlin", ["kotlin", "kotlyn"]],
      ["Jetpack Compose", ["jetpack compose", "compose"]], ["Android", ["android", "android developer"]],
      ["React Native", ["react native", " rn ", "rn"]], ["iOS", ["ios", "iphone", "xcode"]],
      ["REST APIs", ["rest api", "rest apis", "api rest"]], ["Firebase", ["firebase"]],
      ["QA", ["qa", "quality assurance", "testing"]], ["Snyk", ["snyk"]],
      ["Automation", ["automation", "automatizacion", "automatización"]], ["Chatbot", ["chatbot", "bot conversacional", "bots conversacionales"]],
      ["Slack", ["slack"]], ["Backend", ["backend", "back end"]], ["Frontend", ["frontend", "front end"]],
      ["UX/UI", ["ux ui", "diseno interfaces", "diseno aplicaciones"]], ["Full Stack", ["full stack", "fullstack"]],
      ["Tech Lead", ["tech lead", "lider tecnico", "liderazgo tecnologico"]], ["AI", ["inteligencia artificial", "ai", "agentes ia"]]
    ];

    const found = [];
    aliases.forEach(([canonical, forms]) => {
      if (forms.some((form) => {
        const needle = form.trim();
        if (normalized.includes(needle)) return true;
        if (needle.length >= 5) {
          return normalized.split(/[^a-z0+./#]+/).some((word) => levenshtein(word, needle) <= (needle.length >= 8 ? 2 : 1));
        }
        return false;
      })) found.push(canonical);
    });
    return [...new Set(found)];
  }

  async function analyzeVacancy(text) {
    const knowledge = await getVacancyKnowledge();
    const normalized = normalizeRecruiterText(text);
    const evidenceText = JSON.stringify(knowledge).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const technologies = detectedTechnologyAliases(normalized);

    const matched = technologies.filter((technology) => {
      const needle = normalizeRecruiterText(technology);
      return evidenceText.includes(needle) || (["Backend", "Frontend", "Automation", "Chatbot", "QA", "Android", "iOS"].includes(technology) && evidenceText.includes(needle));
    });

    const unknownTerms = [...normalized.matchAll(/\b(?:ruby|rails|php|laravel|java|swift|c#|go|scala|aws|azure|gcp|kubernetes|terraform|vue|svelte|machine learning|deep learning)\b/g)]
      .map((match) => match[0])
      .filter((term) => !evidenceText.includes(normalizeRecruiterText(term)));

    const pending = [...new Set([...unknownTerms.map(titleCase), ...technologies.filter((technology) => !matched.includes(technology))])];

    let roleName = "Vacante tecnológica";
    if (/python|django|chatbot|chat bot|automat/.test(normalized)) roleName = language === "es" ? "Desarrollador Python - Chatbots y automatización" : "Python Developer - Chatbots and Automation";
    else if (/android|kotlin|compose/.test(normalized)) roleName = language === "es" ? "Android Developer" : "Android Developer";
    else if (/react native|\brn\b/.test(normalized)) roleName = "React Native Developer";
    else if (/angular|frontend|ux ui|diseno/.test(normalized)) roleName = language === "es" ? "Desarrollador Frontend - Angular y UX/UI" : "Frontend Developer - Angular and UX/UI";
    else if (/node|backend|python|django/.test(normalized)) roleName = language === "es" ? "Desarrollador Backend" : "Backend Developer";
    else if (/tech lead|lider/.test(normalized)) roleName = language === "es" ? "Tech Lead / Líder Técnico" : "Tech Lead / Technical Lead";
    else if (/full stack/.test(normalized)) roleName = "Full Stack Developer";
    else if (/inteligencia artificial|\bai\b/.test(normalized)) roleName = language === "es" ? "Desarrollador con inteligencia artificial" : "AI-Aware Software Developer";

    const isDetailedVacancy = /must|required|requisitos|responsabil|indispensable|desired|deseable|años|years|senior|inglés|english|degree|licenciatura|framework|experiencia/.test(normalized);
    let percentage = null;
    if (isDetailedVacancy) {
      const essentialTerms = matched;
      const directCount = essentialTerms.length;
      const unknownCount = pending.length;
      const totalRequirements = Math.max(directCount + unknownCount, 1);
      const responsibilityMatch = /api|backend|frontend|mobile|movil|android|testing|qa|automati|lider|architecture|arquitect/.test(normalized);
      const score = directCount * 70 + (responsibilityMatch ? 20 : 0);
      percentage = Math.max(5, Math.min(95, Math.round(score / (totalRequirements + (responsibilityMatch ? 1 : 0)))));
    }

    const isEnglishRequirement = /inglés avanzado|english advanced|advanced english|fluent english|inglés fluido/.test(normalized);
    if (isEnglishRequirement) pending.push(language === "es" ? "Inglés avanzado no confirmado (nivel actual básico)" : "Advanced English not confirmed (current level: beginner)");

    const relatedExperience = [];
    if (/python|django|chatbot|automat/.test(normalized)) relatedExperience.push("Zubale: Python, Django, Docker, Slack, chatbots y automatización");
    if (/node|backend|api/.test(normalized)) relatedExperience.push("Macropay: Node.js, JavaScript, APIs REST, Parse y integración entre backend, web y Android");
    if (/android|kotlin|compose|movil|mobile/.test(normalized)) relatedExperience.push("Macropay: Kotlin, Jetpack Compose, Clean Architecture, MVVM, Room, Hilt y publicación Android");
    if (/react native|rn|ios/.test(normalized)) relatedExperience.push("Zubale y Servifácil: React Native, Android e iOS, Xcode y publicación en Play Store/App Store");
    if (/angular|frontend|web|ux ui|diseno/.test(normalized)) relatedExperience.push("Macropay: portal web con Angular, TypeScript, JavaScript, APIs REST y propuesta de interfaz aceptada");
    if (/qa|snyk|security|seguridad|testing/.test(normalized)) relatedExperience.push("Macropay: pruebas unitarias, funcionales, QA, Snyk, ciberseguridad y proceso de liberación");
    if (/tech lead|lider|lead/.test(normalized)) relatedExperience.push("Macropay: colaboración técnica transversal con arquitectura, backend, frontend, QA y producto; Maestría en Administración y Liderazgo");

    const transferable = ["Lógica de programación", "Integración de APIs REST", "Resolución de incidencias", "Comunicación entre sistemas", "Pruebas y publicación de aplicaciones"];

    const analysis = { roleName, percentage, matched: [...new Set(matched)], missing: [...new Set(pending)], essential: matched, desired: [], transferable, relatedExperience, knowledge, text, preliminary: percentage === null };
    latestAnalysis = analysis;
    recruiterState.intention = "vacancy_analysis";
    recruiterState.role = roleName;
    recruiterState.technologies = technologies;
    recruiterState.description = text;
    recruiterState.relatedExperience = relatedExperience;
    recruiterState.matches = analysis.matched;
    recruiterState.pending = analysis.missing;
    recruiterState.analysis = analysis;
    recruiterState.cvType = roleName;
    saveRecruiterState();
    return analysis;
  }

  function renderVacancyAnalysis(analysis) {
    const es = language === "es";
    const body = document.createElement("div");
    body.className = "laura-ai-analysis";

    const addParagraph = (text, strongPrefix) => {
      const p = document.createElement("p");
      if (strongPrefix) {
        const strong = document.createElement("strong");
        strong.textContent = strongPrefix;
        p.append(strong, document.createTextNode(text));
      } else p.textContent = text;
      body.append(p);
    };

    addParagraph(analysis.roleName, es ? "Puesto analizado: " : "Analyzed role: ");

    const roleLower = analysis.roleName.toLowerCase();
    let summary;
    if (/android|kotlin|compose|mobile|móvil/.test(roleLower)) {
      summary = es
        ? "Laura puede ser una candidata sólida para este puesto porque cuenta con experiencia profesional en desarrollo Android con Kotlin y Jetpack Compose en Macropay, incluyendo arquitectura, persistencia, integraciones, pruebas y publicación de versiones."
        : "Laura can be a strong candidate for this role because she has professional Android experience with Kotlin and Jetpack Compose at Macropay, including architecture, persistence, integrations, testing, and app releases.";
    } else if (/angular|frontend|ux|ui|web/.test(roleLower)) {
      summary = es
        ? "Laura cuenta con experiencia real en desarrollo web con Angular, TypeScript y JavaScript en Macropay, donde participó en un portal de administración de notificaciones push integrado con servicios backend, Parse y aplicaciones Android."
        : "Laura has real web development experience with Angular, TypeScript, and JavaScript at Macropay, where she contributed to a push-notification administration portal integrated with backend services, Parse, and Android apps.";
    } else if (/python|django|backend|node|node\.js/.test(roleLower)) {
      summary = es
        ? "Laura cuenta con experiencia profesional en backend e integración de servicios: Node.js y JavaScript en Macropay, y Python, Django y Docker en Zubale para automatizaciones y un chatbot integrado con Slack."
        : "Laura has professional backend and integration experience: Node.js and JavaScript at Macropay, and Python, Django, and Docker at Zubale for automation and a Slack-integrated chatbot.";
    } else if (/react native|ios|multiplataforma/.test(roleLower)) {
      summary = es
        ? "Laura tiene experiencia comprobada en aplicaciones Android e iOS con React Native en Zubale y Servifácil, además de preparación y liberación de versiones a Google Play Store y Apple App Store."
        : "Laura has verified React Native experience for Android and iOS at Zubale and Servifácil, including preparing and releasing versions to Google Play Store and Apple App Store.";
    } else if (/tech lead|lider|líder|lead/.test(roleLower)) {
      summary = es
        ? "Laura combina experiencia técnica con colaboración transversal y liderazgo funcional de proyectos en Macropay. Su formación en Administración y Liderazgo complementa su participación con arquitectura, backend, frontend, QA y producto."
        : "Laura combines technical experience with cross-functional project leadership at Macropay. Her Administration and Leadership studies complement collaboration with architecture, backend, frontend, QA, and product teams.";
    } else {
      summary = es
        ? "Laura cuenta con una trayectoria multidisciplinaria en desarrollo móvil, backend, integración de servicios, automatización, pruebas y publicación de aplicaciones. Sus fortalezas se relacionan con la experiencia real documentada en Macropay, Zubale y Servifácil."
        : "Laura has a multidisciplinary background in mobile development, backend work, service integration, automation, testing, and app releases. Her strengths are supported by documented experience at Macropay, Zubale, and Servifácil.";
    }
    addParagraph(summary);

    addParagraph(
      analysis.matched.slice(0, 12).join(", ") || (es ? "Se identificaron habilidades transferibles, pero no coincidencias técnicas directas confirmadas." : "Transferable strengths were identified, but no confirmed direct technical matches."),
      es ? "Habilidades coincidentes: " : "Matching skills: "
    );
    addParagraph(
      analysis.missing.slice(0, 12).join(", ") || (es ? "No se identificaron requisitos adicionales pendientes en la descripción proporcionada." : "No additional pending requirements were identified in the provided description."),
      es ? "Requisitos pendientes de confirmar: " : "Requirements pending confirmation: "
    );
    addParagraph(
      analysis.percentage + "%",
      es ? "Compatibilidad estimada: " : "Estimated compatibility: "
    );
    addParagraph(es
      ? "Esta compatibilidad es una estimación explicable basada exclusivamente en evidencia profesional confirmada; no representa una garantía de contratación."
      : "This compatibility is an explainable estimate based only on confirmed professional evidence; it is not a hiring guarantee.");
    addParagraph(es
      ? "Si deseas conocer más sobre la experiencia de Laura, sus proyectos o cómo puede contribuir a tu equipo, no dudes en contactarla directamente. Actualmente cuenta con disponibilidad inmediata y estará encantada de conversar contigo sobre nuevas oportunidades profesionales."
      : "If you would like to learn more about Laura's experience, projects, or how she could contribute to your team, feel free to contact her directly. She is currently immediately available and will be glad to discuss new professional opportunities.");

    const actions = document.createElement("div");
    actions.className = "laura-ai-analysis-actions";
    const pdfButton = document.createElement("button");
    pdfButton.type = "button";
    pdfButton.textContent = es ? "Generar CV personalizado" : "Generate personalized resume";
    pdfButton.addEventListener("click", () => generatePersonalizedCv(analysis));
    const generalButton = document.createElement("button");
    generalButton.type = "button";
    generalButton.textContent = es ? "Generar CV general" : "Generate general resume";
    generalButton.addEventListener("click", () => generatePersonalizedCv(null));
    const contactButton = document.createElement("a");
    contactButton.href = "https://lauraac.github.io/PortafolioLau14/#contacto";
    contactButton.target = "_blank";
    contactButton.rel = "noopener noreferrer";
    contactButton.textContent = es ? "Contactar a Laura" : "Contact Laura";
    const emailButton = document.createElement("a");
    emailButton.href = "mailto:lauraac140231@gmail.com";
    emailButton.textContent = es ? "Enviar correo" : "Send email";
    const linkedinButton = document.createElement("a");
    linkedinButton.href = "https://www.linkedin.com/in/laura-alfonso-974689107/";
    linkedinButton.target = "_blank";
    linkedinButton.rel = "noopener noreferrer";
    linkedinButton.textContent = "LinkedIn";
    const againButton = document.createElement("button");
    againButton.type = "button";
    againButton.textContent = es ? "Analizar otra vacante" : "Analyze another vacancy";
    againButton.addEventListener("click", () => {
      input.value = es ? "Analiza esta vacante: " : "Analyze this vacancy: ";
      input.focus();
    });
    actions.append(pdfButton, generalButton, contactButton, emailButton, linkedinButton, againButton);
    body.append(actions);
    const message = document.createElement("p");
    message.className = "laura-ai-message";
    message.dataset.role = "assistant";
    message.append(body);
    messagesContainer.append(message);
    scrollToLatest();
    return body;
  }

  function generatePersonalizedCv(analysis) {
    const es = language === "es";
    const knowledge = vacancyKnowledge || latestAnalysis?.knowledge;
    if (!knowledge) { getVacancyKnowledge().then(() => generatePersonalizedCv(analysis)); return; }
    setStatus(es ? "Generando el CV en PDF…" : "Generating the PDF resume…", "info");

    try {
      const matched = analysis ? analysis.matched : [];
      const lines = [];
      lines.push(knowledge.profile.name);
      lines.push(knowledge.profile.professional_title);
      lines.push((knowledge.profile.location || "") + " | " + (knowledge.profile.email || "") + " | " + (knowledge.profile.phone || ""));
      lines.push("");
      lines.push(es ? "PERFIL PROFESIONAL:" : "PROFESSIONAL PROFILE:");
      lines.push(knowledge.profile.summary);
      if (analysis) {
        lines.push("");
        lines.push(es ? "PUESTO OBJETIVO:" : "TARGET ROLE:");
        lines.push(analysis.roleName);
      }
      lines.push("");
      lines.push(es ? "EXPERIENCIA DESTACADA:" : "RELEVANT EXPERIENCE:");

      const experiences = [...knowledge.experience].sort((a, b) => {
        const aText = JSON.stringify(a).toLowerCase();
        const bText = JSON.stringify(b).toLowerCase();
        const aScore = matched.reduce((sum, tech) => sum + (aText.includes(tech.toLowerCase()) ? 5 : 0), 0);
        const bScore = matched.reduce((sum, tech) => sum + (bText.includes(tech.toLowerCase()) ? 5 : 0), 0);
        return bScore - aScore;
      });
      experiences.forEach((job) => {
        lines.push(job.role + " - " + job.company);
        lines.push(job.period);
        lines.push(job.summary);
        if (job.delivery_and_quality?.length) {
          job.delivery_and_quality.slice(0, 6).forEach((item) => lines.push("- " + item));
        }
        if (job.technologies?.length) lines.push((es ? "Tecnologias: " : "Technologies: ") + job.technologies.join(" | "));
        lines.push("");
      });

      lines.push(es ? "HABILIDADES:" : "SKILLS:");
      const skillList = matched.length ? matched : Object.values(knowledge.skills).flat();
      lines.push([...new Set(skillList)].join(" | "));
      lines.push("");
      lines.push(es ? "FORMACION:" : "EDUCATION:");
      knowledge.education.forEach((item) => lines.push(item.qualification + (item.institution ? " - " + item.institution : "")));
      if (knowledge.certifications_and_training?.length) {
        lines.push(es ? "Certificaciones y formacion:" : "Certifications and training:");
        knowledge.certifications_and_training.forEach((item) => lines.push("- " + item));
      }
      lines.push("");
      lines.push(es ? "IDIOMAS:" : "LANGUAGES:");
      lines.push(es ? "Español: nativo | Inglés: básico (A1), actualmente en aprendizaje" : "Spanish: native | English: beginner (A1), currently learning");

      const blob = createTextPdf(lines, es ? "Curriculum profesional - Laura Alfonso" : "Professional Resume - Laura Alfonso");
      downloadPdf(blob, es ? dynamicCvFilename(analysis).replace(".pdf", "_ES.pdf") : dynamicCvFilename(analysis).replace(".pdf", "_EN.pdf"));
      setStatus(es ? "CV listo: la descarga del PDF ha comenzado." : "Resume ready: the PDF download has started.", "success");
    } catch (error) {
      setStatus(es ? "No se pudo generar el PDF. Inténtalo de nuevo." : "The PDF could not be generated. Please try again.", "error");
      console.error("PDF generation failed", error);
    }
  }

  async function submitQuestion(question) {
    const normalized = question.trim();
    if (normalized.length < 2) {
      setStatus(strings[language].tooShort, "error");
      input.focus();
      return;
    }
    if (normalized.length > MAX_QUESTION_LENGTH) {
      setStatus(strings[language].tooLong, "error");
      return;
    }
    const configResult = validConfig();
    if (!configResult.valid) {
      setStatus(configResult.text, "error");
      return;
    }
    if (!captchaToken) {
      setStatus(strings[language].captchaRequired, "error");
      captchaContainer.scrollIntoView({ block: "nearest" });
      return;
    }
    sending = true;
    sendButton.disabled = true;
    input.disabled = true;
    setStatus(strings[language].thinking, "info");
    welcome.hidden = true;
    addMessage("user", normalized);
    if (/generar cv general|generate general resume/i.test(normalized)) {
      try {
        await getVacancyKnowledge();
        recruiterState.cvType = "general";
        recruiterState.analysis = null;
        saveRecruiterState();
        generatePersonalizedCv(null);
      } catch {
        setStatus(strings[language].errors.knowledge_unavailable, "error");
      } finally {
        sending = false;
        input.disabled = false;
        sendButton.disabled = !input.value.trim();
        input.value = "";
      }
      return;
    }
    if (isCvRequest(normalized)) {
      try {
        await getVacancyKnowledge();
        if (recruiterState.analysis || latestAnalysis) {
          const analysis = recruiterState.analysis || latestAnalysis;
          generatePersonalizedCv(analysis);
          addMessage("assistant", language === "es"
            ? "He preparado el CV personalizado utilizando el perfil solicitado anteriormente."
            : "I prepared the personalized resume using the role identified earlier.");
        } else {
          generatePersonalizedCv(null);
          addMessage("assistant", language === "es"
            ? "Como no habías indicado una especialización, generé el CV general. Puedes analizar una vacante para personalizarlo."
            : "Since no specialization was identified, I generated the general resume. You can analyze a vacancy to personalize it.");
        }
      } catch {
        setStatus(strings[language].errors.knowledge_unavailable, "error");
      } finally {
        resetCaptcha();
        sending = false;
        input.disabled = false;
        sendButton.disabled = !input.value.trim();
        input.value = "";
      }
      return;
    }
    if (isProfileRequest(normalized) && !isSpecificExperienceQuestion(normalized)) {
      try {
        const analysis = await analyzeVacancy(normalized);
        renderVacancyAnalysis(analysis);
        conversation.push({ role: "user", content: normalized }, { role: "assistant", content: "Vacancy analysis generated for " + analysis.roleName });
        setStatus("");
      } catch {
        setStatus(strings[language].errors.knowledge_unavailable, "error");
      } finally {
        resetCaptcha();
        sending = false;
        input.disabled = false;
        sendButton.disabled = !input.value.trim();
        input.value = "";
      }
      return;
    }
    const requestMessages = [
      ...conversation.slice(-6),
      { role: "user", content: normalized }
    ];
    const typing = showTypingIndicator();
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(new URL("/chat", configResult.workerUrl), {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "X-Turnstile-Token": captchaToken
        },
        body: JSON.stringify({ messages: requestMessages })
      });
      let payload;
      try {
        payload = await response.json();
      } catch {
        throw new Error("invalid_response");
      }
      if (!response.ok || typeof payload.reply !== "string") {
        const error = new Error(payload.code || "ai_unavailable");
        error.status = response.status;
        throw error;
      }
      typing.remove();
      const safeReply = Array.from(payload.reply).slice(0, MAX_VISIBLE_REPLY).join("");
      const assistantMessage = addMessage("assistant", "");
      await typeReply(assistantMessage, safeReply);
      conversation.push(
        { role: "user", content: normalized },
        { role: "assistant", content: safeReply }
      );
      conversation = conversation.slice(-8);
      setStatus("");
    } catch (error) {
      typing.remove();
      if (error.name === "AbortError") {
        setStatus(strings[language].timeout, "error");
      } else if (error instanceof TypeError) {
        setStatus(strings[language].networkError, "error");
      } else if (error.message === "invalid_response") {
        setStatus(strings[language].errors.ai_unavailable, "error");
      } else {
        setStatus(errorMessage(error.message, error.status), "error");
      }
    } finally {
      window.clearTimeout(timeout);
      resetCaptcha();
      sending = false;
      input.disabled = false;
      sendButton.disabled = !input.value.trim();
      input.value = "";
      input.focus();
    }
  }

  launcher.addEventListener("click", () => {
    const open = launcher.getAttribute("aria-expanded") !== "true";
    setPanelOpen(open, { focusInput: open, focusLauncher: !open });
  });

  root.querySelector('[data-ai-action="minimize"]').addEventListener("click", () => {
    setPanelOpen(false, { focusLauncher: true });
  });
  root.querySelector('[data-ai-action="close"]').addEventListener("click", () => {
    setPanelOpen(false, { focusLauncher: true });
  });
  root.querySelector('[data-ai-action="reset"]').addEventListener("click", () => {
    if (sending) return;
    conversation = [];
    resetRecruiterState();
    messagesContainer.replaceChildren();
    welcome.hidden = false;
    setStatus("");
    input.value = "";
    resetCaptcha();
    if (!validConfig().valid) loadTurnstile();
    scrollToLatest();
    input.focus();
  });

  form.addEventListener("input", () => {
    sendButton.disabled = sending || !input.value.trim() || !validConfig().valid;
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!sending) void submitQuestion(input.value);
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  suggestions.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-question]");
    if (!button) return;
    input.value = button.dataset.question;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    form.requestSubmit();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden && !document.getElementById("certModal")?.open) {
      setPanelOpen(false, { focusLauncher: true });
    }
  });

  const analyzeVacancyButton = document.getElementById("analyze-vacancy-button");
  const generalCvButton = document.getElementById("general-cv-button");
  if (analyzeVacancyButton) analyzeVacancyButton.addEventListener("click", () => {
    setPanelOpen(true, { focusInput: true });
    input.value = language === "es" ? "Analiza esta vacante: " : "Analyze this vacancy: ";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  if (generalCvButton) generalCvButton.addEventListener("click", () => {
    setPanelOpen(true, { focusInput: true });
    input.value = language === "es" ? "Generar CV general" : "Generate general resume";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });

  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    window.LauraAIDebug = Object.freeze({
      normalizeRecruiterText,
      detectedTechnologyAliases,
      analyzeVacancy,
      generatePersonalizedCv,
      getRecruiterState: () => JSON.parse(JSON.stringify(recruiterState)),
      resetRecruiterState
    });
  }

  updateLanguage();
  new MutationObserver(updateLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });
})();
