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
      welcome: "¡Hola! Soy Laura AI, tu asistente profesional. Pregúntame sobre la experiencia, formación, proyectos o tecnologías de Laura.",
      suggestionIntro: "Puedes empezar con una de estas preguntas:",
      privacy: "No compartas datos personales ni información confidencial. El nivel gratuito de Gemini puede utilizar las solicitudes para mejorar sus productos.",
      inputLabel: "Escribe una pregunta",
      inputPlaceholder: "Escribe tu pregunta…",
      send: "Enviar pregunta",
      powered: "Respuestas generadas con IA a partir de información profesional pública.",
      captchaLabel: "Verificación de seguridad",
      suggestions: [
        "Experiencia profesional",
        "Technologies",
        "Formación académica"
      ],
      questions: [
        "¿Cuál es la experiencia profesional de Laura?",
        "What technologies has Laura worked with?",
        "¿Qué formación académica tiene Laura?"
      ],
      configure: "El asistente necesita configurar una clave pública de Turnstile para activarse. No pegues aquí una clave secreta.",
      captchaLoading: "Cargando la verificación de seguridad…",
      captchaError: "No se pudo cargar la verificación. Comprueba tu conexión y vuelve a abrir el asistente.",
      captchaRequired: "Completa la verificación de seguridad antes de enviar tu pregunta.",
      tooShort: "Escribe una pregunta de al menos 2 caracteres.",
      tooLong: "La pregunta no puede superar los 1200 caracteres.",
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
      welcome: "Hello! I’m Laura AI, your professional assistant. Ask me about Laura’s experience, education, projects, or technologies.",
      suggestionIntro: "You can start with one of these questions:",
      privacy: "Do not share personal or confidential information. Gemini’s free tier may use prompts to improve its products.",
      inputLabel: "Write a question",
      inputPlaceholder: "Write your question…",
      send: "Send question",
      powered: "AI-generated answers based on public professional information.",
      captchaLabel: "Security verification",
      suggestions: [
        "Work experience",
        "Technologies",
        "Education"
      ],
      questions: [
        "What is Laura’s professional experience?",
        "What technologies has Laura worked with?",
        "What is Laura’s education?"
      ],
      configure: "A public Turnstile sitekey must be configured to enable the assistant. Never paste a secret key here.",
      captchaLoading: "Loading security verification…",
      captchaError: "Security verification could not load. Check your connection and reopen the assistant.",
      captchaRequired: "Complete security verification before sending your question.",
      tooShort: "Enter a question with at least 2 characters.",
      tooLong: "The question cannot exceed 1,200 characters.",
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
    "https://lauraac.github.io/PortafolioLau14/assets/archivos/CV_ES_Laura.pdf",
    "https://lauraac.github.io/PortafolioLau14/assets/archivos/CV_EU_Laura.pdf",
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
  const MAX_QUESTION_LENGTH = 1200;
  const MAX_VISIBLE_REPLY = 1800;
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

  updateLanguage();
  new MutationObserver(updateLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });
})();
