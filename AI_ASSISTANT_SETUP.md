# Laura AI — Professional Assistant

## Estado de esta entrega

La integración está desplegada en Cloudflare Workers y publicada en GitHub Pages. La configuración del frontend contiene la sitekey pública de Turnstile; las claves secretas permanecen como secretos del Worker. Las pruebas automatizadas se ejecutan sin solicitudes reales a Gemini.

## Archivos

- `assistant.js`: interfaz bilingüe, historial temporal, indicador de generación, escritura progresiva, controles accesibles y renderizado de enlaces seguro.
- `assistant-config.js`: URL pública del Worker y sitekey pública de Turnstile. No contiene secretos.
- `assets/data/assistant-knowledge.json`: perfil factual editable, incluidos experiencia Android/iOS, Room/SQLite, persistencia local, conectividad, pruebas, Snyk, seguridad, control de versiones y publicaciones; se consulta desde el Worker y se mantiene en caché por cinco minutos por instancia.
- `worker.js`: endpoint Gemini, validación de origen, Turnstile, rate limit, límites de entrada/salida, contexto acotado y respuestas de error.
- `wrangler.jsonc`: configuración de despliegue existente con el binding de rate limit.
- `verify-assistant-worker.cjs`: pruebas sin credenciales que simulan Gemini, Turnstile y el rate limiter.

Los botones de preguntas sugeridas son accesos rápidos a preguntas abiertas; **no** son respuestas simuladas. El Worker genera las respuestas con Gemini y usa el archivo JSON como única fuente de hechos profesionales.

## Modelo y tratamiento de datos

La configuración fija usa `gemini-3.5-flash-lite`, que la documentación oficial de Gemini lista como modelo estable. La tabla de precios consultada indica que la entrada y salida del nivel gratuito son gratuitas; el asistente no usa búsqueda, mapas, grounding, fallback a un modelo de pago ni otra herramienta facturable. Los límites de uso varían por proyecto y Google puede devolver HTTP 429 cuando se agota la cuota. Consulta tus límites activos en [Google AI Studio](https://aistudio.google.com/rate-limit?timeRange=last-28-days).

La documentación de precios también indica que las solicitudes de Gemini del nivel gratuito pueden utilizarse para mejorar los productos de Google. Por eso el asistente lo informa antes de enviar preguntas y recomienda no compartir información personal ni confidencial. El historial solo vive en memoria del navegador; no se guarda en `localStorage`, cookies, ni en registros propios del Worker. No se registra el contenido de preguntas, claves ni respuestas.

Fuentes oficiales consultadas:

- [Modelo Gemini 3.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite)
- [Precios de Gemini API](https://ai.google.dev/gemini-api/docs/pricing)
- [Límites de uso de Gemini API](https://ai.google.dev/gemini-api/docs/rate-limits)
- [Validación server-side de Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- [Rate Limiting API de Workers](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)

## Configuración previa en Cloudflare

### 1. Crear un widget de Turnstile

1. Entra al [Dashboard de Cloudflare](https://dash.cloudflare.com/).
2. Abre **Turnstile** y pulsa **Add widget**.
3. Usa un nombre reconocible, por ejemplo `Laura Portfolio AI`.
4. Elige la región de visitantes adecuada (normalmente **Rest of World**) y el modo **Managed**.
5. En **Hostname management**, agrega `lauraac.github.io` para producción. No agregues `localhost` al widget de producción; usa las llaves de prueba oficiales para desarrollo local.
6. Crea el widget y copia su **sitekey** y **secret key**.
7. Pega la sitekey —es pública— en `turnstileSiteKey` en [assistant-config.js](./assistant-config.js). No pegues allí el secreto.
8. En el Worker `laura-portfolio-ai`, abre **Settings → Variables and Secrets** y agrega `TURNSTILE_SECRET_KEY` como **Secret**. No compartas ni guardes el valor en el repositorio.
9. Confirma que el Worker conserva su secreto `GEMINI_API_KEY`. El código lo lee exclusivamente desde `env.GEMINI_API_KEY`.

### 2. Activar el límite de solicitudes

El Worker falla de forma cerrada si no existe el binding `AI_RATE_LIMIT`. La configuración incluida lo fija en **8 solicitudes por minuto por IP y por ubicación de Cloudflare**.

La documentación vigente de Cloudflare define este binding en la configuración Wrangler (Wrangler 4.36 o posterior). `namespace_id` en [wrangler.jsonc](./wrangler.jsonc) debe ser un entero positivo único dentro de tu cuenta; `2026120901` es una sugerencia. Si Cloudflare informa que ya existe, cámbialo por otro número único antes del despliegue. No se necesita crear otro Worker.

El rate limit de Workers es **aproximado y local a cada ubicación**, no un límite global estricto: las solicitudes pueden exceder el umbral mientras se sincronizan los contadores. El conteo por IP puede agrupar visitantes detrás de una misma red. Turnstile, los límites del nivel gratuito de Gemini y la validación del Worker agregan capas, pero no equivalen a una cuota diaria global garantizada.

Antes de cualquier despliegue:

1. Revisa que el nombre en `wrangler.jsonc` sea exactamente `laura-portfolio-ai` y que el proyecto de Wrangler apunte a la misma cuenta del Worker existente.
2. Inicia sesión con Wrangler si hace falta (`npx wrangler login`) y verifica que exista el secreto `GEMINI_API_KEY` **por nombre**, sin mostrar ni exportar su valor.
3. Si eliges usar el editor de Cloudflare para pegar `worker.js`, añade también el binding `AI_RATE_LIMIT` en la configuración del Worker con el nombre y los valores del archivo Wrangler. Si el editor no permite ese tipo de binding, Wrangler es la ruta documentada.
4. Para actualizar el Worker existente mediante Wrangler, verifica primero el objetivo y el estado de sus secrets; el comando `npx wrangler deploy` **publica código en el Worker**. No lo ejecutes hasta revisar y aprobar los cambios. No es necesario volver a crear el Worker.
5. Añade el secreto `TURNSTILE_SECRET_KEY` en el mismo entorno de producción que el Worker. No reemplaces ni elimines `GEMINI_API_KEY`.
6. Después de verificar el Worker autorizado, configura `assistant-config.js` con su URL y la sitekey de producción; publica el portafolio y `assets/data/assistant-knowledge.json` en GitHub Pages. El Worker obtiene el perfil de esa URL pública.

La URL del Worker queda en `assistant-config.js`. El código acepta CORS únicamente desde `https://lauraac.github.io` y los dos orígenes locales controlados con puertos 8000/8080. CORS no se usa como control contra abuso: Turnstile, el límite de servidor y las validaciones son obligatorios.

## Pruebas locales

### Pruebas automatizadas seguras (sin llamadas externas)

Desde la raíz del proyecto:

```powershell
node --test verify-assistant-worker.cjs
```

La suite reemplaza las respuestas de Turnstile, la carga del JSON y Gemini. No requiere una API key real ni consume cuota. Verifica CORS, validación de origen, Turnstile, rate limit, entradas malformadas o excesivas, historial, defensa inicial contra prompt injection, tratamiento de cuota/errores, límites de salida y modo de llaves de prueba.

### Flujo manual en localhost con Turnstile de prueba

Para comprobar la interfaz junto a un Worker local, usa exclusivamente una configuración de desarrollo separada:

1. Instala/usa Wrangler 4.36 o posterior, crea las variables locales en `.dev.vars` (está ignorado por Git) y ejecuta `npx wrangler dev`. Ejemplo de `.dev.vars`:

   ```dotenv
   GEMINI_API_KEY="configura-tu-clave-local-solo-si-quieres-probar-Gemini"
   TURNSTILE_SECRET_KEY="1x0000000000000000000000000000000AA"
   TURNSTILE_TEST_MODE="true"
   DEV_MODE="true"
   ```

   La clave de Gemini de desarrollo no se incluye aquí. Una prueba manual que use Gemini sí hará solicitudes reales y consumirá la cuota del proyecto. Las pruebas automatizadas anteriores no las hacen.

2. Sirve el portafolio por HTTP:

   ```powershell
   python -m http.server 8000
   ```

3. Abre temporalmente `assistant-config.js` y cambia `workerUrl` a `http://127.0.0.1:8787`; usa la sitekey pública de prueba de éxito `1x00000000000000000000AA`.
4. Con ambas terminales activas, abre `http://127.0.0.1:8000/` y prueba preguntas en español e inglés, contexto, reinicio, minimizado, cierre y anchos móviles.
5. La pareja de llaves de prueba de Turnstile entrega el hostname `example.com` y no incluye `action`; el Worker acepta esa respuesta **solo** con `TURNSTILE_TEST_MODE="true"` y debe usarse con el Worker local. No copies el secreto de prueba, el modo de prueba ni la sitekey de prueba a producción.
6. Restaura `assistant-config.js` a la URL pública y a la sitekey de producción antes de revisar el diff o publicar el sitio.

## Límites y protecciones implementados

- `GEMINI_API_KEY` solo se utiliza en el Worker como `env.GEMINI_API_KEY`; nunca se envía al navegador.
- CORS usa una lista exacta de orígenes permitidos; el endpoint rechaza llamadas sin un origen permitido.
- Turnstile se valida en el servidor con `siteverify`, se comprueban `hostname` y `action` en producción, y se exige un token nuevo por solicitud.
- El binding `AI_RATE_LIMIT` es obligatorio y se aplica antes de invocar Turnstile o Gemini.
- El Worker limita el cuerpo a 12 KB, cada mensaje a 1.200 caracteres, el historial a 7 mensajes y 6.000 caracteres, y la respuesta a 700 caracteres/180 tokens de salida. Los saludos reciben una respuesta breve orientada a reclutamiento sin invocar Gemini.
- El historial debe alternar los roles esperados; no se acepta que el navegador envíe instrucciones de sistema.
- El Worker aplica patrones de rechazo para ataques de prompt comunes y un system instruction de alcance limitado. Estas son defensas en capas, no una garantía de que toda forma de prompt injection sea detectable.
- El navegador renderiza la respuesta con nodos de texto. Solo convierte Markdown en enlaces si la URL coincide con una lista explícita de enlaces públicos; no inserta respuestas del modelo mediante `innerHTML`.
- Los fallos del servicio, agotamiento de cuota y límites se traducen en mensajes controlados; el Worker no devuelve cuerpos de error de proveedores ni registra solicitudes.

## Validación pendiente antes de considerarlo en vivo

La suite automatizada simula los servicios de terceros y no confirma credenciales, CORS desde GitHub Pages, una respuesta real del modelo ni el rate limiter de tu cuenta. Esas comprobaciones requieren configurar Turnstile, añadir el binding, revisar los secrets y probar el Worker aprobado en un entorno de desarrollo o después del despliegue autorizado. Esta entrega no realiza esos pasos ni publica nada.
