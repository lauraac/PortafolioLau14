"use strict";

const translations = {
  "es": {
    "skip": "Saltar al contenido",
    "navAbout": "Sobre mí",
    "navExperience": "Experiencia",
    "navProjects": "Proyectos",
    "navCerts": "Certificaciones",
    "navContact": "Contacto",
    "navSpecialties": "Especialidades",
    "navCases": "Casos",
    "navTechnologies": "Tecnologías",
    "heroEyebrow": "DESARROLLO DE SOFTWARE · ARQUITECTURA · INNOVACIÓN TECNOLÓGICA",
    "heroLead": "Desarrollo de software · Integración de sistemas · Automatización",
    "quote": "“Cada desafío es una oportunidad para aprender, adaptarme y llegar más lejos.”",
    "viewProjects": "Ver proyectos",
    "contactMe": "Contáctame",
    "aboutEyebrow": "PERFIL PROFESIONAL",
    "aboutTitle": "Desarrollo de software para soluciones tecnológicas integrales",
    "aboutSubtitle": "Combino experiencia móvil y multiplataforma con integración de sistemas, automatización y conocimientos de desarrollo web.",
    "aboutMobileTitle": "Desarrollo móvil y multiplataforma",
    "aboutQualityTitle": "Calidad y producción",
    "aboutObjectiveTitle": "Mi objetivo profesional",
    "aboutSectionTitle": "Más allá del código",
    "creativityTitle": "Creatividad y diseño",
    "creativityText": "Disfruto imaginar, diseñar y construir aplicaciones desde una idea hasta convertirlas en productos reales. Me interesa especialmente la experiencia de usuario (UX) y la calidad de cada detalle.",
    "perseveranceTitle": "Perseverancia y resolución de problemas",
    "perseveranceText": "Los desafíos técnicos me motivan a investigar, aprender y encontrar soluciones. No me doy por vencida fácilmente; cuando algo parece imposible, busco otra manera de conseguirlo.",
    "learningTitle": "Aprendizaje y crecimiento",
    "learningText": "Me gusta mantenerme actualizada, explorar nuevas tecnologías y utilizar herramientas de inteligencia artificial para mejorar mis procesos de desarrollo, siempre con criterio y validación.",
    "goalTitle": "Mi siguiente gran objetivo",
    "goalText": "Seguir creciendo profesionalmente, fortalecer mi inglés hasta alcanzar un nivel que me permita colaborar con equipos internacionales y participar en proyectos de impacto global.",
    "philosophyTitle": "Mi filosofía",
    "philosophyQuote": "Que alguien diga que no se puede no significa que sea imposible. Cada desafío es una oportunidad para aprender, crear y demostrar que sí se puede.",
    "philosophyClosing": "Mi objetivo no es solamente escribir código, sino crear tecnología que haga la diferencia.",
    "aiTitle": "IA aplicada al desarrollo",
    "aiText": "Utilizo herramientas de inteligencia artificial como apoyo para investigar, analizar código, generar pruebas y mejorar mi productividad, siempre revisando y validando los resultados.",
    "languageTitle": "Idiomas",
    "languageText": "Español: nativo. Inglés: nivel básico (A1), actualmente en aprendizaje. Disponible para comunicación técnica en español.",
    "cvTitle": "Currículum",
    "cvText": "Descarga mi currículum en español o en inglés.",
    "experienceEyebrow": "TRAYECTORIA",
    "experienceTitle": "Experiencia profesional",
    "macropayDates": "Senior Software Developer · Agosto 2024 – Noviembre 2026",
    "macropayText": "Participación en el desarrollo y mantenimiento de aplicaciones Android empresariales, incluyendo Club Macropay, beneficios financieros, Apartadito, Macropay Chip, chat, Live Chat, notificaciones, tarjetas dinámicas, Android TV y publicación de versiones.",
    "servifacilDates": "Desarrolladora de Software Sr. · Oct 2023 – Ago 2024",
    "servifacilText": "Responsable del desarrollo, mantenimiento y evolución de la aplicación móvil de Servifácil para Android e iOS.",
    "servifacilAreas": "Responsabilidades",
    "servifacilArea1": "Desarrollo, mantenimiento y evolución de la aplicación móvil de Servifácil para Android e iOS.",
    "servifacilArea2": "Implementación de funcionalidades con React Native, compatibles con distintas plataformas y versiones de sistemas operativos.",
    "servifacilArea3": "Desarrollo de promociones comerciales y funciones para mejorar la experiencia y la interacción de las personas usuarias.",
    "servifacilArea4": "Optimización del rendimiento, la estabilidad, la usabilidad y la experiencia de usuario (UX/UI).",
    "servifacilArea5": "Gestión del ciclo de vida de la aplicación, desde el desarrollo y las pruebas hasta su publicación en Google Play Store y Apple App Store.",
    "servifacilArea6": "Uso de Xcode y Android Studio para compilar, configurar, depurar y generar versiones.",
    "servifacilArea7": "Análisis, diagnóstico y resolución de incidencias, además del mantenimiento correctivo y evolutivo.",
    "servifacilArea8": "Implementación de mejoras continuas alineadas con las necesidades comerciales y los requerimientos del negocio.",
    "servifacilArea9": "Gestión de actualizaciones y compatibilidad con distintos dispositivos para asegurar la calidad y continuidad operativa.",
    "zubaleDates": "Desarrolladora de Software · Jul 2022 – Jul 2023",
    "zubaleText": "Desarrollo móvil con React Native y TypeScript, integración de funcionalidades y herramientas de depuración.",
    "projectsEyebrow": "TRABAJO DESTACADO",
    "projectsTitle": "Proyectos y especialidades",
    "projectsNote": "Algunos desarrollos profesionales son privados; aquí describo mis aportaciones sin exponer código ni información confidencial.",
    "project1Title": "Aplicaciones Android en producción",
    "project1Text": "Evolución de funcionalidades, arquitectura, persistencia con Room, notificaciones push y monitoreo con Crashlytics.",
    "project2Title": "Publicación y calidad",
    "project2Text": "Preparación de versiones, validación con QA, corrección de incidencias y mantenimiento de aplicaciones publicadas en Google Play.",
    "project3Title": "Experiencias multiplataforma",
    "project3Text": "Desarrollo de interfaces y funcionalidades para Android, Android TV y aplicaciones con React Native.",
    "certEyebrow": "APRENDIZAJE CONTINUO",
    "certTitle": "Certificaciones y logros",
    "contactEyebrow": "HABLEMOS",
    "contactTitle": "Construyamos algo valioso",
    "contactText": "Estoy abierta a oportunidades profesionales y proyectos tecnológicos en desarrollo de software, aplicaciones móviles, integración de sistemas y automatización. Escríbeme por correo, llámame o utiliza el formulario para ponerte en contacto conmigo.",
    "formName": "Nombre",
    "formEmail": "Correo electrónico",
    "formMessage": "Mensaje",
    "formNameInvalid": "Escribe tu nombre.",
    "formEmailInvalid": "Escribe un correo electrónico válido.",
    "formMessageInvalid": "Escribe un mensaje de al menos 10 caracteres, sin contar espacios al inicio o al final.",
    "formSend": "Enviar mensaje",
    "backTop": "Volver arriba ↑",
    "aboutText": ", con experiencia en la creación, evolución y mantenimiento de aplicaciones y soluciones digitales.",
    "aboutExperience": ", así como conocimientos de desarrollo web, integración de APIs REST, comunicación con servicios backend y diseño de arquitecturas de software escalables y mantenibles.",
    "aboutApproach": "Desarrollo soluciones tecnológicas seguras y eficientes, colaboro con equipos técnicos y me interesa contribuir a proyectos de desarrollo de software, arquitectura, automatización, liderazgo y gestión tecnológica.",
    "menuOpen": "Abrir menú",
    "menuClose": "Cerrar menú",
    "certView": "Vista ampliada del certificado",
    "certClose": "Cerrar certificado",
    "certExpand": "Ampliar",
    "technologies": "Tecnologías",
    "navLabel": "Principal",
    "homeLabel": "LAC inicio",
    "pageTitle": "LAC | Senior Software Developer",
    "pageDescription": "Portafolio de Laura Alfonso Contreras, Senior Software Developer con experiencia en desarrollo de software, arquitectura, aplicaciones móviles y multiplataforma, integración de APIs, automatización y conocimientos de desarrollo web.",
    "ogTitle": "Laura Alfonso Contreras | Senior Software Developer",
    "ogDescription": "Desarrollo de software, arquitectura, integración de sistemas, automatización y desarrollo móvil y multiplataforma.",
    "ogImageAlt": "Portafolio profesional de Laura Alfonso Contreras, Senior Software Developer.",
    "heroTitle": "Senior Software Developer",
    "heroSummary": "Desarrollo soluciones tecnológicas escalables, seguras y eficientes, combinando experiencia técnica, arquitectura de software, integración de sistemas, automatización y liderazgo.",
    "viewCases": "Explorar casos",
    "linkedInAction": "LinkedIn",
    "gitHubAction": "GitHub",
    "heroRole": "Desarrolladora de Software",
    "heroSeniority": "Sénior",
    "aboutIntro": "Soy ",
    "aboutIdentity": "Laura Alfonso Contreras, Senior Software Developer, licenciada en Informática y con estudios de Maestría en Administración y Liderazgo",
    "aboutExperienceIntro": "Mi experiencia profesional incluye el desarrollo de aplicaciones para ",
    "aboutPlatforms": "Android, Android TV y React Native",
    "aboutStackIntro": "Trabajo con tecnologías como ",
    "aboutStack": "Kotlin, Jetpack Compose, JavaScript, HTML, CSS, Firebase y Git",
    "aboutArchitecture": ", aplicando principios de Clean Architecture, MVVM y buenas prácticas de desarrollo de software.",
    "aboutServices": "Tengo experiencia integrando servicios externos, SDKs, sistemas de autenticación, notificaciones push, persistencia local y funcionalidades conectadas con plataformas backend. También participo en procesos de pruebas, optimización, resolución de incidencias y publicación de aplicaciones en ",
    "aboutObjective": "Mi objetivo es seguir creciendo profesionalmente y contribuir a proyectos tecnológicos internacionales, aportando soluciones de calidad, capacidad de adaptación y una mentalidad de mejora continua.",
    "cvSpanish": "CV en español",
    "cvEnglish": "CV en inglés",
    "projectAndroidAlt": "Ilustración futurista de desarrollo Android",
    "projectReleaseAlt": "Ilustración futurista de publicación de aplicaciones",
    "projectCrossAlt": "Ilustración futurista de Android TV y dispositivos móviles",
    "robotLabel": "Animación futurista de robot metálico rosa y azul",
    "certFrontend": "Desarrollo Web Front-End",
    "certNative": "React Native: Aplicaciones nativas para iOS y Android",
    "certPython": "Máster en Python 3.x: De 0 a experto con práctica",
    "certDjango": "Curso práctico de Django: Desarrollo Web Backend con Python",
    "projectQualityStack": "Google Play · Pruebas de calidad · Git · Crashlytics",
    "skillRest": "APIs REST",
    "certificateAlt1": "Certificado Samsung Knox Professional",
    "certificateAlt2": "Certificado Samsung Knox Associate",
    "certificateAlt3": "Certificado Android Enterprise Professional",
    "certificateAlt4": "Certificado Android Enterprise Associate",
    "certificateAlt5": "Diploma de Desarrollo Web Front-End de Laboratoria",
    "certificateAlt6": "Certificado React Native para iOS y Android",
    "certificateAlt7": "Certificado Máster en Python 3.x",
    "certificateAlt8": "Certificado Desarrollo Web Backend con Django",
    "certificateAlt9": "Certificado JavaScript",
    "certificateAlt10": "Certificado CSS",
    "certificateAlt11": "Certificado HTML",
    "certificateAlt12": "Certificado React y Redux",
    "certificateAlt13": "Certificado SQL",
    "certificateAlt14": "Certificado jQuery",
    "specialtyEyebrow": "DESARROLLO DE SOFTWARE Y ARQUITECTURA",
    "specialtyTitle": "Experiencia técnica transversal",
    "specialtySoftwareTitle": "Desarrollo de software",
    "specialtySoftwareText": "Desarrollo de funcionalidades, arquitectura, integración de servicios REST y mantenimiento de código.",
    "specialtyTroubleTitle": "Diagnóstico y análisis de causa raíz",
    "specialtyTroubleText": "Diagnóstico de incidencias, análisis de logs, reproducción de escenarios y validación de soluciones.",
    "specialtyReliabilityTitle": "Confiabilidad de sistemas",
    "specialtyReliabilityText": "Estabilidad de aplicaciones, manejo de excepciones, persistencia, Crashlytics y pruebas de regresión.",
    "specialtySecurityTitle": "Seguridad y privacidad",
    "specialtySecurityText": "Protección de información sensible, cifrado, JNI, gestión de dependencias y vulnerabilidades móviles.",
    "specialtyReleaseTitle": "Gestión de versiones",
    "specialtyReleaseText": "Gestión de builds, APK/AAB, ambientes DEV/QA/UAT/PROD y publicación en tiendas.",
    "specialtyAutomationTitle": "Automatización y soporte operativo",
    "specialtyAutomationText": "Bots, herramientas internas, automatización de tareas y seguimiento de incidencias operativas.",
    "specialtyCollaborationTitle": "Colaboración técnica",
    "specialtyCollaborationText": "Comunicación con desarrollo, QA y equipos backend para resolver problemas y validar cambios.",
    "casesEyebrow": "EVIDENCIA DE PROCESO",
    "casesTitle": "Casos de desarrollo tecnológico",
    "caseProblemLabel": "Problema:",
    "caseRoleLabel": "Participación:",
    "caseSolutionLabel": "Solución:",
    "case1Title": "Club Macropay y beneficios financieros",
    "case1Problem": "Representar saldos, movimientos, bonificaciones y reglas de negocio con experiencias coherentes.",
    "case1Role": "Desarrollo de funcionalidades, interfaces, persistencia e integración con servicios REST.",
    "case1Solution": "Componentes, Jetpack Compose, reglas de negocio y actualización de modelos de datos.",
    "case1Tech": "Kotlin · Compose · REST · Room · MVVM",
    "case2Title": "Migración de datos y compatibilidad",
    "case2Problem": "Datos incompletos o inconsistentes tras actualizar la aplicación entre versiones.",
    "case2Role": "Reproducción del escenario, investigación de logs y análisis de caché y migraciones.",
    "case2Solution": "Validación de integridad, migraciones controladas, pruebas de regresión y compatibilidad.",
    "case2Tech": "Room · SQLite · Coroutines · Logcat · Regresión",
    "case3Title": "Seguridad y vulnerabilidades móviles",
    "case3Problem": "Dependencias vulnerables y protección de información sensible.",
    "case3Role": "Análisis con Snyk, actualización de dependencias y revisión de componentes nativos.",
    "case3Solution": "Correcciones validadas, cifrado, JNI/C++ y configuración por ambientes.",
    "case4Title": "Chatbot y atención digital",
    "case4Problem": "Integrar chat, WhatsApp y llamadas con navegación y notificaciones coherentes.",
    "case4Role": "Configuración de canales, servicios, deep links y resolución de incidencias.",
    "case4Solution": "Integración con Infobip y reglas dinámicas del backend, validadas por escenarios.",
    "case5Title": "Chip Macropay y telecomunicaciones",
    "case5Problem": "Mantener funcionalidades de recarga y servicios móviles durante la evolución de la app.",
    "case5Role": "Integración de APIs, configuración dinámica y validación de versiones.",
    "case5Solution": "Evolución compatible y participación en builds y publicaciones de tiendas.",
    "case6Title": "Android TV y administración remota",
    "case6Problem": "Administrar estados de dispositivos y comunicación remota de forma confiable.",
    "case6Role": "Desarrollo de bloqueos, eventos y diagnóstico de comunicaciones.",
    "case6Solution": "Integración de servicios y protocolos con manejo de estados y errores.",
    "case7Title": "Tarjetas dinámicas y componentes reutilizables",
    "case7Problem": "Adaptar interfaces financieras a reglas y estados variables sin duplicar componentes.",
    "case7Role": "Diseño de componentes, estados y adaptación de información dinámica.",
    "case7Solution": "Interfaces reutilizables conectadas con servicios y modelos consistentes.",
    "case8Title": "Calidad y publicación de aplicaciones",
    "case8Problem": "Validar funcionalidades y publicar versiones compatibles entre ambientes.",
    "case8Role": "Pruebas unitarias, instrumentadas e integración; preparación y publicación de builds.",
    "case8Solution": "Control de ambientes, regresiones, APK/AAB y actualización de SDK.",
    "case9Title": "Automatización y herramientas internas",
    "case9Problem": "Reducir tareas repetidas y mejorar el seguimiento de procesos operativos.",
    "case9Role": "Desarrollo y mantenimiento de bots, herramientas internas y automatizaciones en Zubale.",
    "case9Solution": "Automatización de tareas con revisión técnica y colaboración con equipos internos.",
    "macropayAreas": "Áreas de especialización",
    "macroArea1": "Beneficios financieros, saldos, bonificaciones, depósitos, canjes y reglas de negocio.",
    "macroArea2": "Tarjetas dinámicas, componentes reutilizables, autenticación, estados de interfaz y manejo de errores.",
    "macroArea3": "Chip Macropay, recargas, APIs REST, Remote Config y procesos de liberación.",
    "macroArea4": "Infobip, chat, WhatsApp, llamadas, deep links y notificaciones push con Parse/Firebase.",
    "macroArea5": "Android TV, MQTT, bloqueo y administración remota de estados de dispositivos.",
    "macroArea6": "Migraciones de bases de datos, caché, integridad de datos, diagnóstico de problemas y análisis de causa raíz.",
    "macroArea7": "Seguridad móvil, Snyk, cifrado, JNI/C++, Knox y Android Enterprise.",
    "macroArea8": "Pruebas, compilaciones, APK/AAB, ambientes, SDK de Android y publicación en tiendas.",
    "contactEmail": "Correo principal",
    "contactAlternate": "Correo alternativo",
    "contactPhone": "Teléfono",
    "formDelivery": "Tu nombre, correo y mensaje se procesan mediante FormSubmit para contactar a Laura, sin salir de esta página.",
    "formSubject": "Nuevo contacto desde el portafolio de Laura Alfonso",
    "formSending": "Enviando…",
    "formPending": "Estamos enviando tu mensaje. Espera un momento.",
    "formSuccess": "Correo enviado, gracias por contactarme.",
    "formError": "No se pudo confirmar el envío. Tu texto se conserva; puedes intentarlo más tarde o escribirme directamente por correo.",
    "formActivation": "El formulario aún requiere activar el correo de destino en FormSubmit. No se ha confirmado el envío. Por favor, contacta a Laura directamente por correo.",
    "formUncertain": "Correo enviado, gracias por contactarme.",
    "formUnavailable": "Para enviar sin salir de esta página, activa JavaScript o utiliza los enlaces de correo.",
    "formLocal": "Abre el portafolio desde su dirección web para enviar el mensaje. También puedes usar los enlaces de correo.",
    "technologyEyebrow": "TECNOLOGÍAS Y ESPECIALIDADES",
    "technologyTitle": "Tecnologías por área profesional",
    "techLanguages": "Lenguajes de programación",
    "techMobile": "Desarrollo móvil y multiplataforma",
    "techArchitecture": "Arquitectura de software",
    "techSecurity": "Seguridad",
    "techBackend": "Servicios e integraciones",
    "techData": "Bases de datos y persistencia",
    "techQuality": "Calidad y diagnóstico de problemas",
    "techRelease": "Compilación y gestión de versiones",
    "techAI": "Inteligencia artificial y automatización",
    "techAIText": "Desarrollo asistido por IA · Automatización de tareas · Bots · Análisis de código · Documentación técnica",
    "techWeb": "Desarrollo web (formación)",
    "aiSectionEyebrow": "IA COMO HERRAMIENTA PARA EL DESARROLLO",
    "aiSectionTitle": "Inteligencia artificial aplicada al desarrollo de software",
    "aiSectionText": "Utilizo herramientas de IA para apoyar el desarrollo de software, análisis de código, investigación de errores, generación y revisión de pruebas, refactorización, documentación, arquitectura y prototipado. Las soluciones se validan mediante análisis técnico, pruebas y revisión del código.",
    "aiItem1": "Análisis de errores e incidentes",
    "aiItem2": "Generación y revisión de pruebas",
    "aiItem3": "Refactorización y documentación técnica",
    "aiItem4": "Evaluación de alternativas y automatización de tareas",
    "aiVideoLabel": "Video de presentación de Laura AI",
    "aiVideoPlay": "Reproducir video con sonido",
    "aiVideoAutoplayBlocked": "El navegador bloqueó la reproducción automática. Pulsa el botón para escuchar el video.",
    "aiVideoUnavailable": "No se pudo reproducir el video. Comprueba tu conexión e inténtalo con los controles.",
    "lupaEyebrow": "PROYECTO PERSONAL · EN DESARROLLO",
    "lupaText": "Mercado en línea móvil personal actualmente en desarrollo. El concepto incluye autenticación, exploración de productos, arquitectura modular y persistencia local.",
    "lupaStatus": "Estado: concepto y desarrollo activo. Capturas y publicación no disponibles públicamente.",
    "educationEyebrow": "FORMACIÓN ACADÉMICA",
    "educationTitle": "Tecnología, administración y liderazgo",
    "educationMasters": "Estudios de Maestría",
    "educationMastersTitle": "Administración y Liderazgo",
    "educationDegree": "Licenciatura",
    "educationDegreeTitle": "Informática",
    "educationPending": "Institución y fechas pendientes de confirmación.",
  },
  "en": {
    "skip": "Skip to content",
    "navAbout": "About",
    "navExperience": "Experience",
    "navProjects": "Projects",
    "navCerts": "Certifications",
    "navContact": "Contact",
    "navSpecialties": "Specialties",
    "navCases": "Case Studies",
    "navTechnologies": "Technologies",
    "heroEyebrow": "SOFTWARE DEVELOPMENT · ARCHITECTURE · TECHNOLOGICAL INNOVATION",
    "heroLead": "Software development · Systems integration · Automation",
    "quote": "“Every challenge is an opportunity to learn, adapt, and go further.”",
    "viewProjects": "View projects",
    "contactMe": "Contact me",
    "aboutEyebrow": "PROFESSIONAL PROFILE",
    "aboutTitle": "Software development for end-to-end technology solutions",
    "aboutMobileTitle": "Mobile and Cross-platform Development",
    "aboutQualityTitle": "Quality and Production",
    "aboutObjectiveTitle": "My Professional Objective",
    "aboutText": ", with experience creating, evolving, and maintaining applications and digital solutions.",
    "aiTitle": "AI-assisted development",
    "aiText": "I use artificial intelligence tools to support research, code analysis, test creation, and productivity, while reviewing and validating the results.",
    "languageTitle": "Languages",
    "languageText": "Spanish: native. English: beginner (A1), currently learning. Comfortable with technical communication in Spanish.",
    "cvTitle": "Resume",
    "cvText": "Download my resume in Spanish or English.",
    "experienceEyebrow": "CAREER",
    "experienceTitle": "Professional experience",
    "macropayDates": "Senior Software Developer · Aug 2024 – Nov 2026",
    "macropayText": "Participation in the development and maintenance of enterprise Android applications, including Club Macropay, financial benefits, Apartadito, Macropay Chip, chat, Live Chat, notifications, dynamic cards, Android TV, and app releases.",
    "servifacilDates": "Senior Software Developer · Oct 2023 – Aug 2024",
    "servifacilText": "Responsible for the development, maintenance, and ongoing improvement of Servifácil's mobile app for Android and iOS.",
    "servifacilAreas": "Responsibilities",
    "servifacilArea1": "Developed, maintained, and evolved Servifácil's mobile app for Android and iOS.",
    "servifacilArea2": "Implemented React Native features, ensuring compatibility across platforms and operating system versions.",
    "servifacilArea3": "Implemented commercial promotions and features to improve user experience and engagement.",
    "servifacilArea4": "Optimized performance, stability, usability, and user experience (UX/UI).",
    "servifacilArea5": "Managed the app lifecycle from development and testing through releases on Google Play Store and Apple App Store.",
    "servifacilArea6": "Used Xcode and Android Studio to compile, configure, debug, and generate releases.",
    "servifacilArea7": "Analyzed, diagnosed, and resolved technical incidents, and performed corrective and evolutionary maintenance.",
    "servifacilArea8": "Implemented continuous improvements aligned with commercial needs and business requirements.",
    "servifacilArea9": "Managed updates and compatibility across mobile devices to ensure quality and operational continuity.",
    "zubaleDates": "Software Developer · Jul 2022 – Jul 2023",
    "zubaleText": "React Native and TypeScript mobile development, feature integration, and debugging tools.",
    "projectsEyebrow": "SELECTED WORK",
    "projectsTitle": "Projects and specialties",
    "projectsNote": "Some professional work is proprietary; I describe my contributions without sharing confidential code or information.",
    "project1Title": "Production Android applications",
    "project1Text": "Feature development, architecture, Room persistence, push notifications, and Crashlytics monitoring.",
    "project2Title": "Releases and quality",
    "project2Text": "Release preparation, QA validation, issue resolution, and maintenance of Google Play applications.",
    "project3Title": "Cross-platform experiences",
    "project3Text": "Interfaces and features for Android, Android TV, and React Native applications.",
    "certEyebrow": "CONTINUOUS LEARNING",
    "certTitle": "Certifications and achievements",
    "contactEyebrow": "LET’S CONNECT",
    "contactTitle": "Let’s build something valuable",
    "contactText": "I am open to professional opportunities and technology projects in software development, mobile applications, systems integration, and automation. Email me, call me, or use the form to get in touch.",
    "formName": "Name",
    "formEmail": "Email",
    "formMessage": "Message",
    "formNameInvalid": "Enter your name.",
    "formEmailInvalid": "Enter a valid email address.",
    "formMessageInvalid": "Enter a message of at least 10 characters, excluding leading and trailing spaces.",
    "formSend": "Send message",
    "backTop": "Back to top ↑",
    "aboutSubtitle": "I combine mobile and cross-platform experience with systems integration, automation, and web development knowledge.",
    "aboutApproach": "I develop secure and efficient technology solutions, collaborate with technical teams, and am interested in contributing to software development, architecture, automation, technical leadership, and technology management projects.",
    "aboutExperience": ", along with knowledge of web development, REST API integration, communication with backend services, and the design of scalable, maintainable software architectures.",
    "aboutSectionTitle": "Beyond the code",
    "creativityTitle": "Creativity and design",
    "creativityText": "I enjoy imagining, designing, and building applications, taking an idea all the way to a real product. I am especially interested in user experience (UX) and the quality of every detail.",
    "perseveranceTitle": "Perseverance and problem solving",
    "perseveranceText": "Technical challenges motivate me to research, learn, and find solutions. I do not give up easily; when something seems impossible, I look for another way to make it happen.",
    "learningTitle": "Learning and growth",
    "learningText": "I enjoy staying up to date, exploring new technologies, and using artificial intelligence tools to improve my development processes, always applying sound judgment and validating the results.",
    "goalTitle": "My next big goal",
    "goalText": "To keep growing professionally, strengthen my English so I can collaborate with international teams, and contribute to projects with a global impact.",
    "philosophyTitle": "My philosophy",
    "philosophyQuote": "Just because someone says it cannot be done does not mean it is impossible. Every challenge is an opportunity to learn, create, and prove that it can be done.",
    "philosophyClosing": "My goal is not simply to write code, but to create technology that makes a difference.",
    "menuOpen": "Open menu",
    "menuClose": "Close menu",
    "certView": "Expanded certificate view",
    "certClose": "Close certificate",
    "certExpand": "Enlarge",
    "technologies": "Technologies",
    "navLabel": "Main",
    "homeLabel": "LAC home",
    "pageTitle": "LAC | Senior Software Developer",
    "pageDescription": "Portfolio of Laura Alfonso Contreras, Senior Software Developer with experience in software development, architecture, mobile and cross-platform applications, API integration, automation, and web development knowledge.",
    "ogTitle": "Laura Alfonso Contreras | Senior Software Developer",
    "ogDescription": "Software development, architecture, systems integration, automation, and mobile and cross-platform development.",
    "ogImageAlt": "Professional portfolio of Laura Alfonso Contreras, Senior Software Developer.",
    "heroTitle": "Senior Software Developer",
    "heroSummary": "I develop scalable, secure, and efficient technology solutions, combining technical experience, software architecture, systems integration, automation, and leadership.",
    "viewCases": "Explore case studies",
    "linkedInAction": "LinkedIn",
    "gitHubAction": "GitHub",
    "heroRole": "Software Developer",
    "heroSeniority": "Senior",
    "aboutIntro": "I am ",
    "aboutIdentity": "Laura Alfonso Contreras, a Senior Software Developer with a Bachelor's degree in Informatics and graduate studies in Administration and Leadership",
    "aboutExperienceIntro": "My professional experience includes developing applications for ",
    "aboutPlatforms": "Android, Android TV, and React Native",
    "aboutStackIntro": "I work with technologies such as ",
    "aboutStack": "Kotlin, Jetpack Compose, JavaScript, HTML, CSS, Firebase, and Git",
    "aboutArchitecture": ", applying Clean Architecture principles, MVVM, and software development best practices.",
    "aboutServices": "I have experience integrating external services, SDKs, authentication systems, push notifications, local persistence, and features connected to backend platforms. I also contribute to testing, optimization, issue resolution, and publishing applications on the ",
    "aboutObjective": "My goal is to keep growing professionally and contribute to international technology projects, delivering quality solutions, adaptability, and a continuous improvement mindset.",
    "cvSpanish": "Resume in Spanish",
    "cvEnglish": "Resume in English",
    "projectAndroidAlt": "Futuristic illustration of Android development",
    "projectReleaseAlt": "Futuristic illustration of application releases",
    "projectCrossAlt": "Futuristic illustration of Android TV and mobile devices",
    "robotLabel": "Futuristic pink and blue metallic robot animation",
    "certFrontend": "Front-End Web Development",
    "certNative": "React Native: Native Applications for iOS and Android",
    "certPython": "Python 3.x Masterclass: From Beginner to Expert with Practice",
    "certDjango": "Practical Django Course: Backend Web Development with Python",
    "projectQualityStack": "Google Play · Quality assurance · Git · Crashlytics",
    "skillRest": "REST APIs",
    "certificateAlt1": "Certificate: Samsung Knox Professional",
    "certificateAlt2": "Certificate: Samsung Knox Associate",
    "certificateAlt3": "Certificate: Android Enterprise Professional",
    "certificateAlt4": "Certificate: Android Enterprise Associate",
    "certificateAlt5": "Laboratoria Front-End Web Development diploma",
    "certificateAlt6": "Certificate: React Native for iOS and Android",
    "certificateAlt7": "Certificate: Python 3.x Masterclass",
    "certificateAlt8": "Certificate: Backend Web Development with Django",
    "certificateAlt9": "Certificate: JavaScript",
    "certificateAlt10": "Certificate: CSS",
    "certificateAlt11": "Certificate: HTML",
    "certificateAlt12": "Certificate: React and Redux",
    "certificateAlt13": "Certificate: SQL",
    "certificateAlt14": "Certificate: jQuery",
    "specialtyEyebrow": "SOFTWARE DEVELOPMENT AND ARCHITECTURE",
    "specialtyTitle": "Cross-functional technical experience",
    "specialtySoftwareTitle": "Software development",
    "specialtySoftwareText": "Feature development, software architecture, REST service integration, and code maintenance.",
    "specialtyTroubleTitle": "Troubleshooting & Root Cause Analysis",
    "specialtyTroubleText": "Incident diagnosis, log analysis, scenario reproduction, and solution validation.",
    "specialtyReliabilityTitle": "System reliability",
    "specialtyReliabilityText": "Application stability, exception handling, persistence, Crashlytics, and regression testing.",
    "specialtySecurityTitle": "Security & Privacy",
    "specialtySecurityText": "Sensitive information protection, encryption, JNI, dependency management, and mobile vulnerabilities.",
    "specialtyReleaseTitle": "Release management",
    "specialtyReleaseText": "Build management, APK/AAB generation, DEV/QA/UAT/PROD environments, and app store releases.",
    "specialtyAutomationTitle": "Automation & Operational Support",
    "specialtyAutomationText": "Bots, internal tools, task automation, and operational incident follow-up.",
    "specialtyCollaborationTitle": "Technical collaboration",
    "specialtyCollaborationText": "Communication with development, QA, and backend teams to resolve issues and validate changes.",
    "casesEyebrow": "PROCESS EVIDENCE",
    "casesTitle": "Technology development case studies",
    "caseProblemLabel": "Problem:",
    "caseRoleLabel": "My participation:",
    "caseSolutionLabel": "Solution:",
    "case1Title": "Club Macropay and financial benefits",
    "case1Problem": "Present balances, movements, bonuses, and business rules through consistent experiences.",
    "case1Role": "Feature development, interfaces, persistence, and REST service integration.",
    "case1Solution": "Reusable components, Jetpack Compose, business rules, and data model updates.",
    "case1Tech": "Kotlin · Compose · REST · Room · MVVM",
    "case2Title": "Database migration and compatibility",
    "case2Problem": "Incomplete or inconsistent data after updating the app across versions.",
    "case2Role": "Scenario reproduction, log investigation, cache analysis, and migration analysis.",
    "case2Solution": "Integrity validation, controlled migrations, regression testing, and compatibility checks.",
    "case2Tech": "Room · SQLite · Coroutines · Logcat · Regression Testing",
    "case3Title": "Mobile security and vulnerability management",
    "case3Problem": "Vulnerable dependencies and the need to protect sensitive information.",
    "case3Role": "Snyk analysis, dependency updates, and native component review.",
    "case3Solution": "Validated fixes, encryption, JNI/C++, and environment-based configuration.",
    "case4Title": "Chatbot and digital customer support",
    "case4Problem": "Integrate chat, WhatsApp, and calls with consistent navigation and notifications.",
    "case4Role": "Channel configuration, service integration, deep links, and incident resolution.",
    "case4Solution": "Infobip integration and dynamic backend rules validated through scenarios.",
    "case5Title": "Chip Macropay and telecom services",
    "case5Problem": "Maintain mobile top-up and telecom features during application evolution.",
    "case5Role": "API integration, dynamic configuration, and version validation.",
    "case5Solution": "Compatible evolution and participation in builds and app store releases.",
    "case6Title": "Android TV and remote administration",
    "case6Problem": "Reliably manage device states and remote communication.",
    "case6Role": "Lock features, event handling, and communication troubleshooting.",
    "case6Solution": "Service and protocol integration with state and error handling.",
    "case7Title": "Dynamic cards and reusable components",
    "case7Problem": "Adapt financial interfaces to variable rules and states without duplicating components.",
    "case7Role": "Component design, state handling, and dynamic information adaptation.",
    "case7Solution": "Reusable interfaces connected to services and consistent data models.",
    "case8Title": "Application quality and publishing",
    "case8Problem": "Validate features and publish compatible versions across environments.",
    "case8Role": "Unit, instrumented, and integration testing; build preparation and publishing.",
    "case8Solution": "Environment control, regressions, APK/AAB, and Android SDK updates.",
    "case9Title": "Automation and internal tools",
    "case9Problem": "Reduce repetitive tasks and improve operational process follow-up.",
    "case9Role": "Bot development and maintenance, internal tools, and Zubale automations.",
    "case9Solution": "Task automation with technical review and internal team collaboration.",
    "macropayAreas": "Areas of specialization",
    "macroArea1": "Financial benefits, balances, bonuses, deposits, redemptions, and business rules.",
    "macroArea2": "Dynamic cards, reusable components, authentication, interface states, and error handling.",
    "macroArea3": "Chip Macropay, mobile top-ups, REST APIs, Remote Config, and release processes.",
    "macroArea4": "Infobip, chat, WhatsApp, calls, deep links, and Parse/Firebase push notifications.",
    "macroArea5": "Android TV, MQTT, locking, and remote device state administration.",
    "macroArea6": "Database migrations, caching, data integrity, troubleshooting, and root cause analysis.",
    "macroArea7": "Mobile security, Snyk, encryption, JNI/C++, Knox, and Android Enterprise.",
    "macroArea8": "Testing, builds, APK/AAB, environments, Android SDK updates, and app publishing.",
    "contactEmail": "Primary email",
    "contactAlternate": "Alternative email",
    "contactPhone": "Phone",
    "formDelivery": "Your name, email, and message are processed by FormSubmit to contact Laura, without leaving this page.",
    "formSubject": "New contact from Laura Alfonso’s portfolio",
    "formSending": "Sending…",
    "formPending": "Your message is being submitted. Please wait a moment.",
    "formSuccess": "Email sent. Thank you for contacting me.",
    "formError": "We could not confirm your submission. Your text has been kept; try again later or email me directly.",
    "formActivation": "This form still requires activation of the recipient email address in FormSubmit. Submission has not been confirmed. Please email Laura directly.",
    "formUncertain": "Email sent. Thank you for contacting me.",
    "formUnavailable": "To send without leaving this page, enable JavaScript or use the email links.",
    "formLocal": "Open the portfolio at its web address to send your message. You can also use the email links.",
    "technologyEyebrow": "STACK & SPECIALIZATIONS",
    "technologyTitle": "Technologies by professional area",
    "techLanguages": "Programming Languages",
    "techMobile": "Mobile and cross-platform development",
    "techArchitecture": "Software Architecture",
    "techSecurity": "Security",
    "techBackend": "Backend & Integrations",
    "techData": "Databases & Persistence",
    "techQuality": "Quality & Troubleshooting",
    "techRelease": "Build & Release Management",
    "techAI": "AI & Automation",
    "techAIText": "AI-assisted development · Task automation · Bots · Code analysis · Technical documentation",
    "techWeb": "Web development (training)",
    "aiSectionEyebrow": "AI AS A DEVELOPMENT TOOL",
    "aiSectionTitle": "Artificial intelligence applied to software development",
    "aiSectionText": "I use AI tools to support software development, code analysis, error investigation, test generation and review, refactoring, documentation, architecture, and prototyping. Solutions are validated through technical analysis, testing, and code review.",
    "aiItem1": "Error and incident analysis",
    "aiItem2": "Test generation and review",
    "aiItem3": "Refactoring and technical documentation",
    "aiItem4": "Alternative evaluation and task automation",
    "aiVideoLabel": "Laura AI introduction video",
    "aiVideoPlay": "Play video with sound",
    "aiVideoAutoplayBlocked": "Your browser blocked autoplay. Select the button to hear the video.",
    "aiVideoUnavailable": "The video could not be played. Check your connection and try the player controls.",
    "lupaEyebrow": "PERSONAL PROJECT · IN DEVELOPMENT",
    "lupaText": "Personal mobile marketplace currently in development. The concept includes authentication, product discovery, modular architecture, and local persistence.",
    "lupaStatus": "Status: active concept and development. Screenshots and store publication are not publicly available.",
    "educationEyebrow": "ACADEMIC EDUCATION",
    "educationTitle": "Technology, administration, and leadership",
    "educationMasters": "Graduate studies",
    "educationMastersTitle": "Administration and Leadership",
    "educationDegree": "Bachelor's degree",
    "educationDegreeTitle": "Computer Science",
    "educationPending": "Institution and dates pending confirmation."
  }
};

// Contact delivery uses the FormSubmit AJAX endpoint declared in the HTML form.
let currentLanguage = "es";
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const languageButton = document.querySelector(".lang-toggle");
const contactForm = document.querySelector('#contact-form');
const contactButton = contactForm.querySelector('button[type="submit"]');
const contactStatus = document.querySelector('#form-status');
let contactSending = false;
let contactStatusKey = '';

function renderContactState() {
  contactButton.textContent = translations[currentLanguage][contactSending ? 'formSending' : 'formSend'];
  contactButton.disabled = contactSending;
  contactForm.setAttribute('aria-busy', String(contactSending));
  contactStatus.textContent = contactStatusKey ? translations[currentLanguage][contactStatusKey] : '';
  contactStatus.dataset.state = contactStatusKey === 'formSuccess'
    ? 'success'
    : contactStatusKey === 'formUncertain'
      ? 'uncertain'
      : contactSending ? 'pending' : contactStatusKey ? 'error' : '';
}

function setContactStatus(key) {
  contactStatusKey = key;
  renderContactState();
}

function validateContactFields() {
  const name = contactForm.querySelector('[name="name"]');
  const email = contactForm.querySelector('[name="email"]');
  const message = contactForm.querySelector('[name="message"]');

  name.setCustomValidity(name.value.trim() ? '' : translations[currentLanguage].formNameInvalid);
  email.setCustomValidity(
    email.value.trim() && email.validity.valid ? '' : translations[currentLanguage].formEmailInvalid,
  );
  message.setCustomValidity(
    message.value.trim().length >= 10 ? '' : translations[currentLanguage].formMessageInvalid,
  );

  return contactForm.reportValidity();
}

document.querySelector("#year").textContent = new Date().getFullYear();

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translated = translations[lang][element.dataset.i18n];
    if (translated !== undefined) element.textContent = translated;
  });
  for (const attribute of ['aria-label', 'alt', 'content', 'value']) {
    document.querySelectorAll('[data-i18n-' + attribute + ']').forEach((element) => {
      const key = element.getAttribute('data-i18n-' + attribute);
      if (translations[lang][key] !== undefined) element.setAttribute(attribute, translations[lang][key]);
    });
  }
  updateMenuLabel();
  document.querySelectorAll('.cert img').forEach((image) => {
    image.setAttribute('aria-label', translations[lang].certExpand + ' ' + image.alt);
  });
  languageButton.textContent = lang === "es" ? "EN" : "ES";
  languageButton.setAttribute(
    "aria-label",
    lang === "es" ? "Change language to English" : "Cambiar idioma a español",
  );
  document.title = translations[lang].pageTitle;
  const activeCertificate = document.querySelector('.cert img[data-active-certificate]');
  if (activeCertificate) document.querySelector('#certModal img').alt = activeCertificate.alt;
  renderContactState();
}

function updateMenuLabel() {
  const key = menuButton.getAttribute('aria-expanded') === 'true' ? 'menuClose' : 'menuOpen';
  menuButton.setAttribute('aria-label', translations[currentLanguage][key]);
}

const mobileMenuQuery = window.matchMedia('(max-width: 700px)');
function setMenuOpen(isOpen, { returnFocus = false } = {}) {
  const shouldOpen = isOpen && mobileMenuQuery.matches;
  navLinks.classList.toggle('open', shouldOpen);
  menuButton.setAttribute('aria-expanded', String(shouldOpen));
  navLinks.inert = mobileMenuQuery.matches && !shouldOpen;
  navLinks.setAttribute('aria-hidden', String(mobileMenuQuery.matches && !shouldOpen));
  updateMenuLabel();
  if (returnFocus) menuButton.focus();
}

setMenuOpen(false);

languageButton.addEventListener("click", () =>
  {
    setLanguage(currentLanguage === "es" ? "en" : "es");
    setMenuOpen(false);
  },
);
menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});
document.addEventListener('click', (event) => {
  if (
    menuButton.getAttribute('aria-expanded') === 'true' &&
    !navLinks.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false, { returnFocus: true });
  }
});
mobileMenuQuery.addEventListener('change', (event) => {
  setMenuOpen(false);
  if (!event.matches) {
    navLinks.inert = false;
    navLinks.setAttribute('aria-hidden', 'false');
  }
});

// Do not use native submission: the visitor stays on the portfolio, even on errors.
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (contactSending || !validateContactFields()) return;
  if (!['https:', 'http:'].includes(window.location.protocol)) {
    setContactStatus('formLocal');
    return;
  }
  const payload = Object.fromEntries(new FormData(contactForm));
  payload.name = payload.name.trim();
  payload.email = payload.email.trim();
  payload.message = payload.message.trim();
  if (payload._honey) {
    setContactStatus('formError');
    return;
  }
  payload._url = window.location.href.split('#')[0];
  payload._replyto = payload.email;
  contactSending = true;
  setContactStatus('formPending');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'strict-origin-when-cross-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) {
      console.warn('Contact form received a non-JSON response', {
        status: response.status,
        contentType: response.headers.get('content-type'),
      });
      setContactStatus('formUncertain');
      return;
    }
    const result = await response.json();
    if (!result || typeof result !== 'object' || Array.isArray(result)) {
      console.warn('Contact form received an invalid response body', { status: response.status });
      setContactStatus('formUncertain');
      return;
    }
    const message = typeof result.message === 'string' ? result.message : '';
    // Activation can be reported with HTTP 200. Never treat a truthy string "false" as acceptance.
    if (/activat|actived|check.{0,20}(?:e-?mail|inbox)|confirm.{0,30}(?:e-?mail|address)|verif.{0,30}(?:e-?mail|address)/i.test(message)) {
      setContactStatus('formActivation');
      return;
    }
    const accepted = result.success === true || result.success === 'true';
    if (!response.ok || !accepted || result.error || result.errors) {
      console.warn('FormSubmit did not confirm the contact submission', {
        status: response.status,
        success: result.success,
        hasError: Boolean(result.error),
        hasErrors: Boolean(result.errors),
      });
      setContactStatus('formUncertain');
      return;
    }
    contactForm.reset();
    setContactStatus('formSuccess');
  } catch (error) {
    console.warn('Contact form confirmation is unavailable', {
      name: error && error.name ? error.name : 'UnknownError',
    });
    setContactStatus('formUncertain');
  } finally {
    clearTimeout(timeout);
    contactSending = false;
    renderContactState();
  }
});

const projectReleaseVideo = document.querySelector('#project-release-video');
if (projectReleaseVideo && typeof IntersectionObserver !== 'undefined') {
  const projectReleasePreview = document.querySelector('#project-release-preview');
  let projectVideoIsVisible = false;
  let projectVideoHasEnded = false;
  const updateProjectVideoPlayback = () => {
    if (projectVideoIsVisible && document.visibilityState === 'visible' && !projectVideoHasEnded) {
      const playback = projectReleaseVideo.play();
      if (playback && typeof playback.catch === 'function') {
        playback.catch((error) => console.warn('Could not autoplay the project video:', error));
      }
    } else {
      projectReleaseVideo.pause();
    }
  };
  projectReleaseVideo.addEventListener('ended', () => {
    projectVideoHasEnded = true;
    projectReleaseVideo.hidden = true;
    projectReleasePreview.hidden = false;
  });
  const projectVideoObserver = new IntersectionObserver((entries) => {
    projectVideoIsVisible = entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5);
    updateProjectVideoPlayback();
  }, { threshold: [0, 0.5] });
  projectVideoObserver.observe(projectReleaseVideo);
  document.addEventListener('visibilitychange', updateProjectVideoPlayback);
}

const aiIntroSection = document.querySelector('#ia');
const aiIntroVideo = document.querySelector('#ai-intro-video');
const aiVideoPlayButton = document.querySelector('#ai-video-play');
const aiVideoStatus = document.querySelector('#ai-video-status');
if (
  aiIntroVideo &&
  aiIntroSection &&
  aiVideoPlayButton &&
  aiVideoStatus &&
  typeof IntersectionObserver !== 'undefined'
) {
  let aiVideoIsVisible = false;
  const videoMessages = () => translations[currentLanguage];
  const showVideoPlaybackError = (error) => {
    if (error && error.name === 'AbortError') return;
    if (error && error.name === 'NotAllowedError') {
      aiVideoPlayButton.hidden = false;
      aiVideoStatus.textContent = videoMessages().aiVideoAutoplayBlocked;
      return;
    }
    aiVideoStatus.textContent = videoMessages().aiVideoUnavailable;
  };
  const playAiVideoWhenVisible = () => {
    if (!aiVideoIsVisible || document.visibilityState !== 'visible') {
      aiIntroVideo.pause();
      return;
    }
    if (aiIntroVideo.ended) aiIntroVideo.currentTime = 0;
    const playback = aiIntroVideo.play();
    if (playback && typeof playback.then === 'function') {
      playback.then(() => {
        aiVideoPlayButton.hidden = true;
        aiVideoStatus.textContent = '';
      }).catch(showVideoPlaybackError);
    }
  };
  const aiVideoObserver = new IntersectionObserver((entries) => {
    aiVideoIsVisible = entries.some(
      (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.15
    );
    playAiVideoWhenVisible();
  }, { threshold: [0, 0.15] });
  aiVideoObserver.observe(aiIntroSection);
  aiVideoPlayButton.addEventListener('click', () => {
    const playback = aiIntroVideo.play();
    if (playback && typeof playback.then === 'function') {
      playback.then(() => {
        aiVideoPlayButton.hidden = true;
        aiVideoStatus.textContent = '';
      }).catch(showVideoPlaybackError);
    }
  });
  document.addEventListener('visibilitychange', playAiVideoWhenVisible);
}

setLanguage("es");

const hologramCanvas = document.querySelector('#hologram-hand');
if (hologramCanvas && typeof hologramCanvas.getContext === 'function') {
  const context = hologramCanvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let hologramFrame = 0;
  let hologramVisible = true;

  const fingerPaths = [
    { side: 'pinkie', base: [0.37,0.63], joints: [[0.31,0.56],[0.24,0.42],[0.21,0.29],[0.20,0.19]], swing: -0.006 },
    { side: 'ring', base: [0.45,0.62], joints: [[0.41,0.51],[0.37,0.34],[0.35,0.18],[0.35,0.08]], swing: -0.004 },
    { side: 'middle', base: [0.53,0.61], joints: [[0.51,0.48],[0.50,0.29],[0.50,0.12],[0.51,0.05]], swing: 0 },
    { side: 'index', base: [0.61,0.63], joints: [[0.63,0.51],[0.67,0.34],[0.70,0.20],[0.72,0.11]], swing: 0.004 },
    { side: 'thumb', base: [0.64,0.69], joints: [[0.72,0.65],[0.79,0.56],[0.84,0.46],[0.87,0.39]], swing: 0.006 },
  ];

  const palmOutline = [
    [0.37,0.63],[0.34,0.71],[0.37,0.80],[0.44,0.88],[0.54,0.91],
    [0.63,0.87],[0.68,0.78],[0.64,0.69],[0.61,0.63],[0.53,0.61],
    [0.45,0.62],[0.37,0.63],
  ];
  const wristOutline = [[0.44,0.88],[0.43,0.97],[0.54,0.99],[0.63,0.87]];
  const scanLines = [
    [0.40,0.70],[0.48,0.72],[0.56,0.72],[0.64,0.69],
    [0.43,0.78],[0.52,0.80],[0.60,0.78],
  ];

  function pointToCanvas(point, width, height, progress, timestamp, index) {
    const scatterX = ((index * 83 + 17) % 100) / 100;
    const scatterY = ((index * 47 + 31) % 100) / 100;
    const eased = 1 - Math.pow(1 - progress, 3);
    const drift = progress === 1 && !reducedMotion.matches
      ? Math.sin(timestamp / 1800 + index * 0.9) * 0.004
      : 0;
    return [
      (scatterX + (point[0] - scatterX) * eased) * width,
      (scatterY + (point[1] - scatterY) * eased + drift) * height,
    ];
  }

  function drawPolyline(points, color, width, alpha = 1) {
    if (points.length < 2) return;
    context.beginPath();
    context.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length; index++) {
      context.lineTo(points[index][0], points[index][1]);
    }
    context.strokeStyle = color;
    context.globalAlpha = alpha;
    context.lineWidth = width;
    context.stroke();
  }

  function resizeHologram() {
    const bounds = hologramCanvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    hologramCanvas.width = Math.max(1, Math.floor(bounds.width * ratio));
    hologramCanvas.height = Math.max(1, Math.floor(bounds.height * ratio));
  }

  function drawHologram(timestamp = 0) {
    if (!hologramVisible) return;
    const bounds = hologramCanvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
      hologramFrame = requestAnimationFrame(drawHologram);
      return;
    }
    resizeHologram();

    const width = hologramCanvas.width;
    const height = hologramCanvas.height;
    const lineWidth = Math.max(1, width * 0.0018);
    context.clearRect(0, 0, width, height);
    context.save();
    context.globalCompositeOperation = 'lighter';

    const progress = reducedMotion.matches ? 1 : Math.min(1, timestamp / 2300);
    let nodeIndex = 0;

    const glow = context.createRadialGradient(width * 0.52, height * 0.58, 0, width * 0.52, height * 0.58, width * 0.34);
    glow.addColorStop(0, 'rgba(255,5,113,0.12)');
    glow.addColorStop(0.48, 'rgba(0,217,255,0.055)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);

    const fingerNodeSets = [];
    fingerPaths.forEach((finger, fingerIndex) => {
      const motion = progress === 1 && !reducedMotion.matches
        ? Math.sin(timestamp / 950 + fingerIndex * 0.72) * finger.swing
        : 0;
      const transformedJoints = finger.joints.map((joint, jointIndex) => [
        joint[0] + motion * (jointIndex + 1),
        joint[1] + (jointIndex === finger.joints.length - 1 ? motion * 0.25 : 0),
      ]);
      const points = [finger.base, ...transformedJoints].map((point) => {
        const canvasPoint = pointToCanvas(point, width, height, progress, timestamp, nodeIndex++);
        return canvasPoint;
      });
      fingerNodeSets.push(points);

      const color = fingerIndex === 1 || fingerIndex === 4
        ? 'rgba(255,5,113,0.88)'
        : 'rgba(43,209,255,0.88)';
      drawPolyline(points, color, lineWidth);

      points.slice(1).forEach((point, jointIndex) => {
        const base = points[jointIndex];
        context.beginPath();
        context.moveTo(base[0] - (point[1] - base[1]) * 0.025, base[1] + (point[0] - base[0]) * 0.025);
        context.lineTo(point[0] - (point[1] - base[1]) * 0.025, point[1] + (point[0] - base[0]) * 0.025);
        context.strokeStyle = fingerIndex % 2 ? 'rgba(255,93,166,0.38)' : 'rgba(111,226,255,0.38)';
        context.lineWidth = lineWidth * 0.55;
        context.stroke();
      });
    });

    const palmPoints = palmOutline.map((point) =>
      pointToCanvas(point, width, height, progress, timestamp, nodeIndex++)
    );
    drawPolyline(palmPoints, 'rgba(170,205,255,0.78)', lineWidth * 1.15);

    const wristPoints = wristOutline.map((point) =>
      pointToCanvas(point, width, height, progress, timestamp, nodeIndex++)
    );
    drawPolyline(wristPoints, 'rgba(0,217,255,0.82)', lineWidth * 1.15);

    scanLines.forEach((line, index) => {
      if (index % 2 === 0) {
        const from = pointToCanvas(line, width, height, progress, timestamp, nodeIndex++);
        const to = pointToCanvas([line[0] + 0.10, line[1] - 0.06], width, height, progress, timestamp, nodeIndex++);
        drawPolyline([from, to], 'rgba(255,5,113,0.48)', lineWidth * 0.55, 0.8);
      }
    });

    const nodes = [
      ...fingerNodeSets.flat(),
      ...palmPoints,
      ...wristPoints,
    ];
    nodes.forEach((node, index) => {
      context.beginPath();
      context.arc(node[0], node[1], Math.max(1.2, width * 0.003), 0, Math.PI * 2);
      context.fillStyle = index % 4 === 0 ? '#ff0571' : '#72dcff';
      context.shadowColor = context.fillStyle;
      context.shadowBlur = width * 0.012;
      context.fill();
      context.shadowBlur = 0;
    });

    context.restore();
    if (!reducedMotion.matches) hologramFrame = requestAnimationFrame(drawHologram);
  }

  const hologramObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        hologramVisible = entries.some((entry) => entry.isIntersecting);
        if (hologramVisible) {
          cancelAnimationFrame(hologramFrame);
          hologramFrame = requestAnimationFrame(drawHologram);
        } else {
          cancelAnimationFrame(hologramFrame);
        }
      }, { threshold: 0.12 })
    : null;
  hologramObserver?.observe(hologramCanvas);
  if (!hologramObserver) hologramFrame = requestAnimationFrame(drawHologram);
}

const skillTags = document.querySelector('.skill-tags');
if (skillTags) {
  const skillChips = [...skillTags.querySelectorAll('span')];
  skillChips.forEach((chip, index) => chip.style.setProperty('--skill-tag-index', index));

  if ('IntersectionObserver' in window) {
    const skillTagsObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        skillTags.classList.toggle('is-visible', true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    skillTagsObserver.observe(skillTags);
  } else {
    skillTags.classList.toggle('is-visible', true);
  }

  let activeSkillChip;
  let skillChipTimeout;
  skillTags.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch') return;
    const chip = event.target.closest('span');
    if (!chip || !skillTags.contains(chip)) return;

    clearTimeout(skillChipTimeout);
    activeSkillChip?.classList.remove('is-touch-active');
    activeSkillChip = chip;
    chip.classList.add('is-touch-active');
    skillChipTimeout = setTimeout(() => {
      chip.classList.remove('is-touch-active');
      if (activeSkillChip === chip) activeSkillChip = null;
    }, 700);
  });
}

// Visor de certificaciones
const certModal = document.getElementById("certModal");
const certModalImage = certModal?.querySelector("img");
const certModalClose = certModal?.querySelector(".cert-modal-close");

if (certModal && certModalImage && certModalClose) {
  document.querySelectorAll(".cert img").forEach((image) => {
    image.setAttribute("tabindex", "0");
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `${translations[currentLanguage].certExpand} ${image.alt}`);

    const openCertificate = () => {
      document.querySelectorAll('.cert img[data-active-certificate]').forEach((item) => item.removeAttribute('data-active-certificate'));
      image.setAttribute('data-active-certificate', '');
      certModalImage.src = image.currentSrc || image.src;
      certModalImage.alt = image.alt;

      certModal.showModal();
    };

    image.addEventListener("click", openCertificate);

    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCertificate();
      }
    });
  });

  certModalClose.addEventListener("click", () => {
    certModal.close();
  });

  certModal.addEventListener("click", (event) => {
    if (event.target === certModal) {
      certModal.close();
    }
  });
}
