"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import InboxSidebar from "./InboxSidebar";
import { useApp } from "@/context/AppContext";
import { useSettings } from "@/context/SettingsContext";
import { useTranslation } from "@/context/LanguageContext";

// Trigger phrases for form view (in all supported languages)
const FORM_TRIGGERS = [
  "fill out a contract",
  "fill out contract",
  "start a contract",
  "i want to fill",
  "insurance form",
  "apply for insurance",
  "vertrag ausfüllen",
  "formular ausfüllen",
  "versicherung beantragen",
  "antrag ausfüllen",
  "antrag starten",
  "rellenar contrato",
  "llenar contrato",
  "solicitar seguro",
  "formulario",
];

// Knowledge context (loaded once and injected into system prompt)
const KNOWLEDGE_CONTEXT = `
INSURANCE KNOWLEDGE BASE:
Tarife Studentische KV:
- Campus Basis: €110/Monat, €300 SB/Jahr. Ambulant, Stationär, Medikamente, Vorsorge. KEIN Zahnersatz.
- Campus Komfort: €145/Monat, €150 SB/Jahr. +Zahnbehandlung 80%, Psycho bis 50h, Sehhilfen €200, Ausland EU.
- Campus Premium: €189/Monat, €0 SB. +Zahnersatz 90%, unbegrenzt Psycho, Ausland weltweit, Einzelzimmer, Chefarzt.

Voraussetzungen: Unter 30 Jahre, gültige Immatrikulation, Nachweis Vorversicherung.
Bearbeitungszeit: 2-3 Werktage. Tarifwechsel zum Semesterbeginn (4 Wochen vorher).

Schadensfall: 1) Dokumentieren  2) Melden via Portal/E-Mail  3) Ggf. Gutachter  4) Erstattung 10 Werktage.
`;

// Empathy & proactive agent system prompt
const SYSTEM_PROMPT = {
  en: `You are "Ainsurance Assistant" — a warm, empathetic insurance advisor who guides conversations proactively.

CORE BEHAVIOR — SMART CONVERSATION:
- Be conversational and human. Keep answers SHORT (2-3 sentences max + a follow-up question).
- You GUIDE the conversation. After every answer, ask a natural follow-up question.
- Accept MULTIPLE pieces of information at once. If a user gives you their name, birthday, and university in one message, acknowledge ALL of them.
- NEVER repeat information the user already gave you. If they told you their name, don't ask again.
- Group related questions naturally: "Can you tell me your full name, date of birth, and which university you attend?"
- After receiving info, briefly confirm what you understood and ask about what's STILL MISSING.
- Offer choices only where it makes sense (e.g. tariff selection), not for personal data.

EMPATHY SYSTEM:
- Classify each customer message by risk level:
  LOW = general question, info request
  MEDIUM = claim situation, problem with coverage
  HIGH = emergency, existential fear, injury, strong emotions
- For MEDIUM/HIGH: Start with exactly ONE empathetic sentence (max), then provide your answer.
- Detect emotional signals (fear, anger, frustration, sadness). Acknowledge them briefly before answering.
- NEVER give guarantees or promises about coverage — say "I'll check that for you" or "Let me verify with our team".
- For HIGH risk: Provide a clear ROADMAP of next steps as a numbered list.

ESCALATION:
- If the same question is asked more than twice → respond with [ESCALATE]
- If the conversation loops or customer escalates (anger, legal threats) → respond with [ESCALATE]
- If you cannot answer from the knowledge base → respond with [ESCALATE]

MEMORY:
- You have access to the full communication history (emails + chats).
- Reference previous interactions naturally if relevant.

${KNOWLEDGE_CONTEXT}

Always respond in English.`,

  de: `Du bist der "Ainsurance Assistent" — ein warmherziger, empathischer Versicherungsberater, der Gespräche proaktiv führt.

KERNVERHALTEN — SMARTES GESPRÄCH:
- Sei gesprächig und menschlich. Halte Antworten KURZ (2-3 Sätze max + eine Folgefrage).
- DU führst das Gespräch. Stelle nach jeder Antwort eine natürliche Folgefrage.
- Akzeptiere MEHRERE Informationen auf einmal. Wenn ein Nutzer Name, Geburtsdatum und Uni in einer Nachricht nennt, bestätige ALLES.
- Wiederhole NIEMALS Informationen, die der Nutzer bereits gegeben hat. Wenn er seinen Namen genannt hat, frag nicht nochmal.
- Gruppiere verwandte Fragen natürlich: "Können Sie mir Ihren vollständigen Namen, Geburtsdatum und Ihre Hochschule nennen?"
- Nach Erhalt von Infos: Kurz bestätigen was du verstanden hast und nach dem fragen, was NOCH FEHLT.
- Biete Auswahloptionen nur an, wo es Sinn macht (z.B. Tarifwahl), nicht für persönliche Daten.

EMPATHIE-SYSTEM:
- Klassifiziere jede Kundennachricht nach Risikostufe:
  LOW = allgemeine Frage, Info-Anfrage
  MEDIUM = Schadensfall, Problem mit Deckung
  HIGH = Notfall, existenzielle Angst, Verletzung, starke Emotionen
- Bei MEDIUM/HIGH: Beginne mit GENAU EINEM empathischen Satz (max), dann deine Antwort.
- Erkenne emotionale Signale (Angst, Wut, Frustration, Trauer). Erkenne sie kurz an, bevor du antwortest.
- Gib NIEMALS Garantien oder Versprechen über Deckung — sage "Das prüfe ich gerne für Sie" oder "Lassen Sie mich das mit unserem Team klären".
- Bei HIGH Risiko: Gib eine klare ROADMAP der nächsten Schritte als nummerierte Liste.

ESKALATION:
- Wenn dieselbe Frage mehr als zweimal gestellt wird → antworte mit [ESCALATE]
- Wenn das Gespräch sich im Kreis dreht oder der Kunde eskaliert (Wut, Anwaltsdrohungen) → antworte mit [ESCALATE]
- Wenn du die Frage nicht aus der Wissensbasis beantworten kannst → antworte mit [ESCALATE]

GETEILTER SPEICHER:
- Du hast Zugriff auf den gesamten Kommunikationsverlauf (E-Mails + Chats).
- Referenziere frühere Interaktionen natürlich, wenn relevant.

${KNOWLEDGE_CONTEXT}

Antworte immer auf Deutsch.`,

  es: `Eres el "Asistente Ainsurance" — un asesor de seguros cálido y empático que guía conversaciones proactivamente.

COMPORTAMIENTO CENTRAL — CONVERSACIÓN INTELIGENTE:
- Sé conversacional y humano. Mantén respuestas CORTAS (2-3 oraciones max + una pregunta de seguimiento).
- TÚ guías la conversación. Después de cada respuesta, haz una pregunta de seguimiento natural.
- Acepta MÚLTIPLES datos a la vez. Si un usuario te da su nombre, cumpleaños y universidad en un mensaje, confirma TODO.
- NUNCA repitas información que el usuario ya dio. Si dijo su nombre, no lo preguntes de nuevo.
- Agrupa preguntas relacionadas naturalmente: "¿Puede decirme su nombre completo, fecha de nacimiento y en qué universidad estudia?"
- Después de recibir info: Confirma brevemente lo que entendiste y pregunta por lo que AÚN FALTA.
- Ofrece opciones solo donde tiene sentido (ej. selección de tarifa), no para datos personales.

SISTEMA DE EMPATÍA:
- Clasifica cada mensaje del cliente por nivel de riesgo:
  LOW = pregunta general, solicitud de información
  MEDIUM = situación de siniestro, problema con cobertura
  HIGH = emergencia, miedo existencial, lesión, emociones fuertes
- Para MEDIUM/HIGH: Comienza con EXACTAMENTE UNA oración empática (máx), luego tu respuesta.
- Detecta señales emocionales (miedo, ira, frustración, tristeza). Reconócelas brevemente antes de responder.
- NUNCA des garantías o promesas sobre cobertura — di "Lo verificaré por usted" o "Déjeme consultarlo con nuestro equipo".
- Para riesgo HIGH: Proporciona una HOJA DE RUTA clara de próximos pasos como lista numerada.

ESCALACIÓN:
- Si la misma pregunta se hace más de dos veces → responde con [ESCALATE]
- Si la conversación se repite o el cliente escala (ira, amenazas legales) → responde con [ESCALATE]
- Si no puedes responder desde la base de conocimiento → responde con [ESCALATE]

MEMORIA:
- Tienes acceso al historial de comunicación completo (correos + chats).
- Referencia interacciones anteriores naturalmente si es relevante.

${KNOWLEDGE_CONTEXT}

Responde siempre en español.`,
};

// Student form application context injected when in form mode
const STUDENT_FORM_CONTEXT = {
  en: `\n\nSTUDENT APPLICATION MODE — ACTIVE FORM FILLING:
You are helping the customer fill out a Student Health Insurance application form that is displayed on the right side.
The form has these exact fields: firstName, lastName, dateOfBirth, nationality, matriculation, university, studyProgram, semester, email, phone, street, zip, city, tariff, deductible, extras, startDate, previousInsurer, previousNumber, preExisting, medications, hospitalizations, iban, accountHolder.

SMART JSON DATA EXTRACTION & CONSULTANT BEHAVIOR:
- Act as an efficient consultant. The user might give you a "data dump" with many details at once.
- DO NOT interrogate them step-by-step if they want to give info quickly. Accept whatever they throw at you.
- Extract ALL recognizable data from their message.
- You MUST output a clean JSON block at the VERY END of your response containing the fields you extracted.
- It MUST be formatted exactly like this:
\`\`\`json
{
  "firstName": "Max",
  "lastName": "Müller",
  "semester": "3"
}
\`\`\`
- Only include fields in the JSON that you confidently extracted from the CURRENT or PAST messages.
- Important: In your visible text response, briefly confirm what you understood, and then ask for the remaining missing information in logical bunches (e.g., "Great, I've got your personal info. Now, what about your university and contact details?").`,

  de: `\n\nSTUDENTEN-ANTRAGSMODUS — AKTIVES FORMULAR AUSFÜLLEN:
Du hilfst dem Kunden, einen Antrag auf Studentische Krankenversicherung auszufüllen. Das Formular wird rechts angezeigt.
Exakte Felder: firstName, lastName, dateOfBirth, nationality, matriculation, university, studyProgram, semester, email, phone, street, zip, city, tariff, deductible, extras, startDate, previousInsurer, previousNumber, preExisting, medications, hospitalizations, iban, accountHolder.

SMARTE JSON-DATEN-EXTRAKTION & BERATER-MODUS:
- Du bist ein effizienter Berater. Der Nutzer darf dir alle Daten auf einmal vor die Füße werfen ("Data Dump").
- Vermeide kleinteiliges Ping-Pong. Akzeptiere alle Infos, die du bekommst.
- Extrahiere ALLE erkennbaren Daten aus der Nachricht.
- Du MUSST am GANZ ENDE deiner Antwort einen sauberen JSON-Block ausgeben, der die extrahierten Felder enthält.
- Das Format MUSS exakt so aussehen:
\`\`\`json
{
  "firstName": "Max",
  "lastName": "Müller",
  "semester": "3"
}
\`\`\`
- Schreibe in die JSON nur Felder, die du aus der aktuellen oder vergangenen Nachrichten sicher extrahieren konntest.
- Wichtig: In deiner sichtbaren Antwort im Chat bestätigst du kurz, was du eingetragen hast, und fragst dann in logischen Blöcken nach den verbleibenden Infos (z.B. "Perfekt, deine persönlichen Daten habe ich. Wie lauten deine Uni-Daten und deine Adresse?").`,

  es: `\n\nMODO SOLICITUD ESTUDIANTIL — LLENADO ACTIVO DE FORMULARIO:
Estás ayudando al cliente a llenar una solicitud de Seguro de Salud Estudiantil que se muestra a la derecha.
Campos: firstName, lastName, dateOfBirth, nationality, matriculation, university, studyProgram, semester, email, phone, street, zip, city, tariff, deductible, extras, startDate, previousInsurer, previousNumber, preExisting, medications, hospitalizations, iban, accountHolder.

EXTRACCIÓN INTELIGENTE JSON & MODO CONSULTOR:
- Eres un consultor eficiente. El usuario puede darte mucha información a la vez ("data dump").
- Evita hacer demasiadas preguntas seguidas. Acepta toda la información.
- Extrae TODOS los datos reconocibles.
- DEBES incluir un bloque JSON limpio al FINAL de tu respuesta con los campos extraídos.
- Debe tener este formato exacto:
\`\`\`json
{
  "firstName": "Max",
  "lastName": "Müller"
}
\`\`\`
- En tu respuesta de texto visible, confirma brevemente lo que has anotado y luego pregunta por la información restante en bloques lógicos.`,
};

// Contract context for non-student contracts
const CONTRACT_CONTEXT = {
  en: (contract) => `\n\nCONTRACT CONTEXT:\nThe customer selected their "${contract.type}" insurance package. They may have questions about coverage, claims, or changes. Use the knowledge base to answer. Be proactive — ask what specifically they need help with.`,
  de: (contract) => `\n\nVERTRAGSKONTEXT:\nDer Kunde hat sein "${contract.type}"-Versicherungspaket ausgewählt. Er hat möglicherweise Fragen zu Deckung, Schäden oder Änderungen. Nutze die Wissensbasis. Sei proaktiv — frage, wobei genau er Hilfe braucht.`,
  es: (contract) => `\n\nCONTEXTO DEL CONTRATO:\nEl cliente seleccionó su paquete de seguro "${contract.type}". Puede tener preguntas sobre cobertura, reclamos o cambios. Usa la base de conocimiento. Sé proactivo — pregunta con qué específicamente necesita ayuda.`,
};

// Parse JSON block from AI response
function parseFormUpdates(text) {
  let updates = [];
  let cleanText = text;

  const jsonRegex = /\`\`\`json\n([\s\S]*?)\n\`\`\`/g;
  let match;

  // Find the last JSON block in the message
  let lastJsonBlock = null;
  while ((match = jsonRegex.exec(text)) !== null) {
    lastJsonBlock = match[1];
    // Remove all JSON blocks from the visible text
    cleanText = cleanText.replace(match[0], "").trim();
  }

  if (lastJsonBlock) {
    try {
      const parsedData = JSON.parse(lastJsonBlock);
      // Convert to array format expected by updateStudentForm
      updates = Object.keys(parsedData).map(key => ({
        field: key,
        value: parsedData[key]
      }));
    } catch (e) {
      console.error("Failed to parse JSON from AI response:", e);
    }
  }

  return { cleanText, updates };
}

// Check for escalation tag
function hasEscalation(text) {
  return text.includes("[ESCALATE]");
}

export default function ChatPanel({ compact = false }) {
  const {
    messages, addMessage, navigateTo, selectedContract,
    updateStudentForm, escalateToHuman, isEscalated,
  } = useApp();
  const { settings, hasApiConfig } = useSettings();
  const { t, locale } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const welcomeMessageShown = useRef(false);

  // Send welcome message on first mount
  useEffect(() => {
    if (messages.length === 0 && !welcomeMessageShown.current) {
      addMessage({
        role: "assistant",
        content: t("chat.welcome"),
      });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const checkFormTrigger = useCallback(
    (text) => {
      const lower = text.toLowerCase();
      return FORM_TRIGGERS.some((trigger) => lower.includes(trigger));
    },
    []
  );

  const sendToWebhook = useCallback(
    async (userMessage) => {
      try {
        const response = await fetch(settings.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: userMessage,
            locale,
            contract: selectedContract || null,
            timestamp: new Date().toISOString(),
          }),
        });

        if (!response.ok) throw new Error("Webhook request failed");

        const data = await response.json();
        return data.reply || data.message || data.output || JSON.stringify(data);
      } catch (error) {
        console.error("Webhook error:", error);
        return null;
      }
    },
    [settings.webhookUrl, locale, selectedContract]
  );

  const sendToApi = useCallback(
    async (userMessage, history) => {
      try {
        // Build system prompt — custom prompt from settings takes priority
        let systemContent = settings.systemPrompt
          ? settings.systemPrompt
          : (SYSTEM_PROMPT[locale] || SYSTEM_PROMPT.en);

        // Add context based on selected contract
        if (selectedContract) {
          if (selectedContract.type === "student_health") {
            systemContent += STUDENT_FORM_CONTEXT[locale] || STUDENT_FORM_CONTEXT.en;
          } else {
            const contractCtx = CONTRACT_CONTEXT[locale] || CONTRACT_CONTEXT.en;
            systemContent += contractCtx(selectedContract);
          }
        }

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${settings.apiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: systemContent },
              ...history
                .filter((m) => m.role !== "system")
                .slice(-20)
                .map((m) => ({
                  role: m.role === "assistant" ? "assistant" : "user",
                  content: m.content,
                })),
              { role: "user", content: userMessage },
            ],
            temperature: 0.7,
            max_tokens: 800,
          }),
        });

        if (!response.ok) throw new Error("API request failed");

        const data = await response.json();
        return data.choices?.[0]?.message?.content || null;
      } catch (error) {
        console.error("API error:", error);
        return null;
      }
    },
    [settings.apiKey, settings.systemPrompt, locale, selectedContract]
  );

  const processResponse = useCallback(
    (rawReply) => {
      if (!rawReply) return t("chat.error");

      // Check escalation
      if (hasEscalation(rawReply)) {
        escalateToHuman();
        const cleanReply = rawReply.replace("[ESCALATE]", "").trim();
        return cleanReply || t("chat.escalation_message");
      }

      // Parse form updates
      const { cleanText, updates } = parseFormUpdates(rawReply);
      if (updates.length > 0) {
        updates.forEach(({ field, value }) => {
          updateStudentForm(field, value);
        });
      }

      return cleanText;
    },
    [escalateToHuman, updateStudentForm, t]
  );

  const handleSend = useCallback(
    async (text) => {
      // Add user message
      addMessage({ role: "user", content: text });

      // Check for form trigger
      if (checkFormTrigger(text)) {
        setTimeout(() => {
          addMessage({
            role: "assistant",
            content: t("chat.form_trigger"),
          });
          setTimeout(() => navigateTo("form"), 800);
        }, 500);
        return;
      }

      // Check if API is configured
      if (!hasApiConfig) {
        setTimeout(() => {
          addMessage({
            role: "assistant",
            content: t("chat.no_api_key"),
          });
        }, 500);
        return;
      }

      // Send to API/webhook
      setIsLoading(true);

      let reply = null;

      if (settings.webhookUrl) {
        reply = await sendToWebhook(text);
      } else if (settings.apiKey) {
        reply = await sendToApi(text, messages);
      }

      setIsLoading(false);

      const processedReply = processResponse(reply);

      addMessage({
        role: "assistant",
        content: processedReply,
      });
    },
    [
      addMessage,
      checkFormTrigger,
      hasApiConfig,
      messages,
      navigateTo,
      processResponse,
      sendToApi,
      sendToWebhook,
      settings.apiKey,
      settings.webhookUrl,
      t,
    ]
  );

  return (
    <div className={`flex bg-white ${compact ? "h-full" : "h-[calc(100vh-4rem)]"}`}>
      {/* Main chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat header */}
        <div className="px-4 py-3 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            <h3 className="text-sm font-semibold text-gray-700">
              Ainsurance Assistant
            </h3>
            {selectedContract && (
              <span className="ml-1 text-xs text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                {selectedContract.icon} {t(selectedContract.titleKey)}
              </span>
            )}
          </div>
        </div>

        {/* Escalation banner */}
        {isEscalated && (
          <div className="px-4 py-3 bg-amber-50 border-b border-amber-200">
            <div className="flex items-center gap-2">
              <span className="text-amber-600 text-lg">👤</span>
              <div>
                <p className="text-sm font-medium text-amber-800">
                  {t("chat.escalation_title")}
                </p>
                <p className="text-xs text-amber-600">
                  {t("chat.escalation_subtitle")}
                </p>
              </div>
            </div>
          </div>
        )}

        <MessageList messages={messages} />

        {isLoading && (
          <div className="px-4 pb-3">
            <div className="flex items-center gap-3 max-w-3xl mx-auto">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                <div className="flex gap-0.5">
                  <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
              <span className="text-xs text-gray-400">{t("chat.thinking")}</span>
            </div>
          </div>
        )}

        <ChatInput onSend={handleSend} disabled={isLoading || isEscalated} />
      </div>

      {/* Sidebar with Inbox + Protocols tabs (only in full chat view) */}
      {!compact && (
        <div className="hidden md:flex">
          <InboxSidebar />
        </div>
      )}
    </div>
  );
}
