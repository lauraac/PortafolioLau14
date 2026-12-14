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
    return /vacante|puesto|job description|hiring|reclut|required|requisitos|buscar|busco|necesito|angular|python|django|node\.js|android senior|react native|ios|tech lead|full stack|desarrollador|developer/.test(value);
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
      if (chunk.length >= 48) { chunks.push(chunk); chunk = []; }
      chunk.push(line);
    });
    if (chunk.length) chunks.push(chunk);

    const all = [];
    all.push("<< /Type /Catalog /Pages 2 0 R >>");
    all.push("PAGE_PLACEHOLDER");
    all.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
    all.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
    const pageIds = [];
    chunks.forEach((chunkLines) => {
      const contentId = all.length + 1;
      let stream = "BT\n/F1 18 Tf\n0 0 0 rg\n50 790 Td\n(" + safePdfText(heading).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)") + ") Tj\nET\n";
      let y = 760;
      chunkLines.forEach((line) => {
        const clean = safePdfText(line).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
        const font = /:$/.test(line) ? "/F2 11 Tf" : "/F1 10 Tf";
        stream += "BT\n" + font + "\n50 " + y + " Td\n(" + clean + ") Tj\nET\n";
        y -= 15;
      });
      all.push("<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream");
      const pageId = all.length + 1;
      pageIds.push(pageId);
      all.push("PAGE_PLACEHOLDER");
      all[contentId - 1] = "<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream";
    });
    all[1] = "<< /Type /Pages /Kids [" + pageIds.map((id) => id + " 0 R").join(" ") + "] /Count " + pageIds.length + " >>";
    let nextIndex = 5;
    chunks.forEach(() => {
      const contentId = nextIndex;
      const pageId = nextIndex + 1;
      all[pageId - 1] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pageWidth + " " + pageHeight + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + contentId + " 0 R >>";
      nextIndex += 2;
    });

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    all.forEach((body, index) => {
      offsets[index + 1] = pdf.length;
      pdf += (index + 1) + " 0 obj\n" + body + "\nendobj\n";
    });
    const xref = pdf.length;
    pdf += "xref\n0 " + (all.length + 1) + "\n";
    pdf += "0000000000 65535 f \n";
    offsets.slice(1).forEach((offset) => { pdf += String(offset).padStart(10, "0") + " 00000 n \n"; });
    pdf += "trailer\n<< /Size " + (all.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
    return new Blob([pdf], { type: "application/pdf" });
  }

  function downloadPdf(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  async function analyzeVacancy(text) {
    const knowledge = await getVacancyKnowledge();
    const lower = text.toLowerCase();
    const techPool = new Set();
    knowledge.experience.forEach((job) => (job.technologies || []).forEach((tech) => techPool.add(tech)));
    Object.values(knowledge.skills || {}).forEach((items) => items.forEach((item) => techPool.add(item)));

    const directAliases = {};
    ["Node.js", "Node js", "REST APIs", "Android", "iOS", "Angular", "Python", "Django", "Docker", "React Native", "Kotlin", "TypeScript", "JavaScript", "Firebase", "Git", "MVVM", "Clean Architecture", "Room", "Xcode", "QA", "Postman", "Full Stack"].forEach((tech) => techPool.add(tech));
    const extracted = [...techPool].filter((tech) => {
      const escaped = tech.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return new RegExp("\\b" + escaped + "\\b", "i").test(lower);
    });

    const matched = [];
    const notConfirmed = [];
    extracted.forEach((tech) => {
      const found = [...techPool].some((known) => known.toLowerCase() === tech.toLowerCase());
      if (found) matched.push(tech); else notConfirmed.push(tech);
    });

    const evidenceText = JSON.stringify(knowledge).toLowerCase();
    const unknownTechMatches = [...lower.matchAll(/\b(?:react|vue|svelte|ruby|rails|php|laravel|java|swift|c#|go|scala|aws|azure|gcp|kubernetes|terraform)\b/g)].map((match) => titleCase(match[0]));
    unknownTechMatches.forEach((tech) => {
      if (!evidenceText.includes(tech.toLowerCase())) notConfirmed.push(tech);
    });

    const essentialSplit = lower.split(/deseable|desired|nice to have|plus|prefer/i)[0];
    const essential = extracted.filter((tech) => essentialSplit.includes(tech.toLowerCase()));
    const desired = extracted.filter((tech) => !essential.includes(tech));

    const responsibilityTerms = /api|desarrollo|arquitectura|automatizaci|publicaci|prueba|manten|integraci|lider|lead|qa|backend|frontend|mobile|móvil|software/;
    const experienceConfirmed = /android|kotlin|compose|react native|node|angular|python|django|docker|firebase|rest|xcode|ios|lider|lead|team|arquitectura|qa/.test(lower) && extracted.length > 0;

    const weights = {
      essential: essential.length ? 45 : 0,
      experience: responsibilityTerms.test(lower) ? 30 : 0,
      desired: desired.length ? 10 : 0,
      level: /senior|lead|líder|lider|experiencia|experience|years|años/.test(lower) ? 10 : 0,
      other: /english|inglés|idioma|location|ubicación|degree|licenciatura/.test(lower) ? 5 : 0
    };
    const active = Object.values(weights).reduce((sum, value) => sum + value, 0);
    const scale = active ? 100 / active : 1;

    let score = 0;
    if (essential.length) {
      const directEssential = essential.filter((tech) => evidenceText.includes(tech.toLowerCase())).length;
      score += 45 * scale * (directEssential / essential.length);
    }
    if (weights.experience) score += experienceConfirmed ? 30 * scale : 15 * scale;
    if (desired.length) {
      const directDesired = desired.filter((tech) => evidenceText.includes(tech.toLowerCase())).length;
      score += 10 * scale * (directDesired / desired.length);
    }
    if (weights.level) score += /senior|experience|experiencia|lead|líder|lider/.test(lower) ? 10 * scale : 5 * scale;
    if (weights.other) score += 2.5 * scale;
    const percentage = Math.max(0, Math.min(100, Math.round(score)));

    const roleMatch = text.match(/(?:puesto|position|role|busco|necesito|buscar|hiring)[^\n:.]{0,90}/i);
    const roleName = roleMatch ? roleMatch[0].replace(/^(?:puesto|position|role|busco|necesito|buscar|hiring)\s*:?[\s-]* /i, "").trim() : (essential[0] ? titleCase(essential[0]) + " Developer" : "Vacante tecnológica");

    const uniqueMatched = [...new Set(matched)].filter((tech) => evidenceText.includes(tech.toLowerCase()));
    const uniqueMissing = [...new Set(notConfirmed.filter((tech) => !evidenceText.includes(tech.toLowerCase())))];
    latestAnalysis = { roleName, percentage, matched: uniqueMatched, missing: uniqueMissing, essential, desired, weights, knowledge, text };
    return latestAnalysis;
  }

  function renderVacancyAnalysis(analysis) {
    const es = language === "es";
    const title = es ? "Puesto analizado: " : "Analyzed role: ";
    const body = document.createElement("div");
    body.className = "laura-ai-analysis";
    body.innerHTML = "";
    const addLine = (label, value) => { const p = document.createElement("p"); p.innerHTML = "<strong></strong> <span></span>"; p.querySelector("strong").textContent = label; p.querySelector("span").textContent = value; body.append(p); };
    addLine(title, analysis.roleName);
    addLine(es ? "Compatibilidad estimada:" : "Estimated compatibility:", analysis.percentage + "%");
    addLine(es ? "Coincidencias comprobadas:" : "Confirmed matches:", analysis.matched.slice(0, 12).join(", ") || (es ? "No confirmadas" : "Not confirmed"));
    addLine(es ? "Requisitos pendientes de confirmar:" : "Requirements pending confirmation:", analysis.missing.slice(0, 12).join(", ") || (es ? "Ninguno identificado" : "None identified"));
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
    actions.append(pdfButton, generalButton, contactButton);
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
    const matched = analysis ? analysis.matched : [];
    const lines = [];
    lines.push(knowledge.profile.name);
    lines.push(knowledge.profile.professional_title);
    lines.push((knowledge.profile.location || "") + " | " + (knowledge.profile.email || "") + " | " + (knowledge.profile.phone || ""));
    lines.push("");
    lines.push(es ? "PERFIL PROFESIONAL:" : "PROFESSIONAL PROFILE:");
    lines.push(knowledge.profile.summary);
    lines.push("");
    lines.push(es ? "EXPERiencia DESTACADA:" : "RELEVANT EXPERIENCE:");
    const experiences = [...knowledge.experience].sort((a, b) => {
      const aText = JSON.stringify(a).toLowerCase();
      const bText = JSON.stringify(b).toLower();
      const aScore = matched.reduce((sum, tech) => sum + (aText.includes(tech.toLowerCase()) ? 5 : 0), 0);
      const bScore = matched.reduce((sum, tech) => sum + (bText.includes(tech.toLowerCase()) ? 5 : 0), 0);
      return bScore - aScore;
    });
    experiences.forEach((job) => {
      lines.push(job.role + " - " + job.company);
      lines.push(job.period);
      lines.push(job.summary);
      if (job.technologies && job.technologies.length) lines.push("Tecnologias: " + job.technologies.join(" | "));
      lines.push("");
    });
    lines.push(es ? "HABILIDADES:" : "SKILLS:");
    lines.push(matched.length ? matched.join(" | ") : Object.values(knowledge.skills).flat().join(" | "));
    lines.push("");
    lines.push(es ? "FORMACION:" : "EDUCATION:");
    knowledge.education.forEach((item) => lines.push(item.qualification + (item.institution ? " - " + item.institution : "")));
    lines.push("");
    lines.push(es ? "IDIOMAS:" : "LANGUAGES:");
    lines.push("Espanol: nativo | Ingles: basico (A1), actualmente en aprendizaje");
    if (analysis) {
      lines.push("");
      lines.push(es ? "VACANTE OBJETIVO: " + analysis.roleName : "TARGET ROLE: " + analysis.roleName);
      lines.push(es ? "Compatibilidad estimada: " + analysis.percentage + "% (evaluacion preliminar explicable)" : "Estimated compatibility: " + analysis.percentage + "% (preliminary explainable assessment)");
    }
    const blob = createTextPdf(lines, es ? "Curriculum profesional - Laura Alfonso" : "Professional Resume - Laura Alfonso");
    downloadPdf(blob, es ? "CV_Laura_Alfonso_ES.pdf" : "Laura_Alfonso_Resume_EN.pdf");
    setStatus(es ? "CV listo: la descarga ha comenzado." : "Resume ready: download has started.", "success");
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
    if (isVacancyRequest(normalized) && !/experiencia (profesional|en)|qué tecnología|what technologies|skills|habilidades técnicas|frontend y backend|frontend and backend/i.test(normalized)) {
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

  updateLanguage();
  new MutationObserver(updateLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });
})();
