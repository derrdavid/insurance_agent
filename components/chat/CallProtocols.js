"use client";

import { useState } from "react";
import { Phone, Clock, CheckCircle, ArrowLeft, User, Bot } from "lucide-react";
import { useTranslation } from "@/context/LanguageContext";

const DUMMY_PROTOCOLS = {
  en: [
    {
      id: "p1",
      title: "Claim Dispute – Water Damage",
      customer: "Max Mustermann",
      date: "2026-02-14",
      duration: "12:34",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Good afternoon, Mr. Mustermann. I see you have an open claim regarding water damage at your property. How can I help you today?" },
        { speaker: "customer", text: "Yes, my claim was rejected and I don't understand why. The pipe burst in January and caused significant damage to my basement." },
        { speaker: "agent", text: "I understand your frustration. Let me pull up your case... I can see the claim was initially flagged because the damage report mentioned 'gradual water ingress', which is typically excluded under standard home insurance." },
        { speaker: "customer", text: "But it wasn't gradual! The pipe burst suddenly during the frost. I have photos with timestamps." },
        { speaker: "agent", text: "That's very helpful. If you can provide those timestamped photos along with a plumber's report confirming sudden pipe failure, we can reclassify this as an acute event. I'll reopen the claim right now." },
        { speaker: "customer", text: "I already have the plumber's invoice, it clearly states 'frost-related pipe burst'. Where should I send the documents?" },
        { speaker: "agent", text: "Perfect. I'll send you a secure upload link to your email right after this call. Once we receive the documents, the review should take 3-5 business days. I've also flagged this as priority given the delay. Is there anything else?" },
        { speaker: "customer", text: "No, that's great. Thank you for your help!" },
        { speaker: "agent", text: "You're welcome, Mr. Mustermann. You'll receive the upload link within the next 10 minutes. I'll personally follow up with you by Friday. Have a good day!" },
      ],
    },
    {
      id: "p2",
      title: "Policy Upgrade – Family Coverage",
      customer: "Lisa Müller",
      date: "2026-02-16",
      duration: "08:47",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Hello Ms. Müller, thank you for calling Ainsurance. I understand you'd like to discuss your life insurance policy?" },
        { speaker: "customer", text: "Yes, I recently had a baby and I need to update my coverage. My current policy only covers me, but I want to add my husband and child." },
        { speaker: "agent", text: "Congratulations on the new addition! Looking at your current policy – you have a €500,000 term life insurance. For a family of three, I'd recommend we look at a few options." },
        { speaker: "customer", text: "What would you suggest? I want to make sure both my husband and my daughter are protected if something happens to me." },
        { speaker: "agent", text: "Given your mortgage of €350,000 and a new child, I'd suggest increasing your coverage to €650,000. We can also add a family rider that covers your husband Thomas for €200,000. The child benefit rider is actually free for children under 18." },
        { speaker: "customer", text: "That sounds reasonable. How much more would I pay monthly?" },
        { speaker: "agent", text: "Your current premium is €45/month. With the increased coverage and family rider, it would be approximately €72/month. Since you're a non-smoker with no pre-existing conditions, you qualify for our preferred rate." },
        { speaker: "customer", text: "That works for me. Can we do this now?" },
        { speaker: "agent", text: "Absolutely! I'll prepare the amendment documents. You'll receive them digitally for e-signature. The new coverage will be effective from the first of next month. I'll also update the beneficiary to include your daughter. Done – you'll get the documents within the hour!" },
      ],
    },
    {
      id: "p3",
      title: "Emergency – Accident Abroad",
      customer: "Tom Fischer",
      date: "2026-02-11",
      duration: "15:22",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Ainsurance emergency line, this is Sarah. How can I assist you?" },
        { speaker: "customer", text: "Hi, I'm calling from Thailand. I had a motorbike accident and I'm at a hospital in Chiang Mai. They want me to pay upfront and I don't have enough money. My travel insurance should cover this." },
        { speaker: "agent", text: "I'm sorry to hear that, Mr. Fischer. Let me verify your policy immediately... Yes, I can see your travel insurance is active and covers medical emergencies including motor vehicle accidents. What hospital are you at?" },
        { speaker: "customer", text: "Chiang Mai RAM Hospital. They're saying the bill could be around 150,000 Baht, about €4,000. I have a broken collarbone and they want to do surgery." },
        { speaker: "agent", text: "Your policy covers up to €50,000 in medical expenses abroad, so this is fully covered. I'll contact the hospital directly to arrange a guarantee of payment. You should NOT pay out of pocket. Can you put someone from the hospital billing department on the phone?" },
        { speaker: "customer", text: "Yes, I'll get the nurse... [pause] ... Here she is." },
        { speaker: "agent", text: "[After speaking with hospital staff] Mr. Fischer, I've arranged a direct guarantee of payment with the hospital. They'll proceed with your treatment without requiring upfront payment. I've also notified our local assistance partner in Thailand – they'll send someone to the hospital to help you with any logistics." },
        { speaker: "customer", text: "Oh thank god. I was really worried. What about the follow-up treatment when I get back to Germany?" },
        { speaker: "agent", text: "Follow-up care in Germany is covered under your regular health insurance. I'll document everything so the transition is seamless. Also, your policy includes medical repatriation – once the doctors clear you for travel, we'll arrange your flight home in a comfortable seating class. I'll call you again tomorrow to check on you. Please save this case number: TF-2026-0211." },
        { speaker: "customer", text: "Thank you so much, Sarah. I really appreciate the help." },
        { speaker: "agent", text: "Take care, Mr. Fischer. Focus on getting better. We'll handle everything else. Call this number anytime if you need anything – it's available 24/7." },
      ],
    },
  ],
  de: [
    {
      id: "p1",
      title: "Schadenstreit – Wasserschaden",
      customer: "Max Mustermann",
      date: "2026-02-14",
      duration: "12:34",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Guten Tag, Herr Mustermann. Ich sehe, Sie haben einen offenen Schadensfall bezüglich eines Wasserschadens an Ihrem Eigentum. Wie kann ich Ihnen heute helfen?" },
        { speaker: "customer", text: "Ja, mein Antrag wurde abgelehnt und ich verstehe nicht warum. Das Rohr ist im Januar geplatzt und hat erhebliche Schäden an meinem Keller verursacht." },
        { speaker: "agent", text: "Ich verstehe Ihre Frustration. Lassen Sie mich Ihren Fall aufrufen... Ich sehe, dass der Anspruch zunächst markiert wurde, weil im Schadensbericht 'allmählich eindringendes Wasser' erwähnt wurde, was normalerweise in der Standard-Hausratversicherung ausgeschlossen ist." },
        { speaker: "customer", text: "Aber es war nicht allmählich! Das Rohr ist plötzlich während des Frosts geplatzt. Ich habe Fotos mit Zeitstempeln." },
        { speaker: "agent", text: "Das ist sehr hilfreich. Wenn Sie diese Fotos mit Zeitstempel zusammen mit einem Klempnerbericht vorlegen können, der einen plötzlichen Rohrbruch bestätigt, können wir dies als akutes Ereignis umklassifizieren. Ich öffne den Antrag jetzt wieder." },
        { speaker: "customer", text: "Ich habe bereits die Klempnerrechnung, sie besagt eindeutig 'frostbedingter Rohrbruch'. Wohin soll ich die Dokumente senden?" },
        { speaker: "agent", text: "Perfekt. Ich sende Ihnen direkt nach diesem Anruf einen sicheren Upload-Link an Ihre E-Mail. Sobald wir die Dokumente erhalten, sollte die Prüfung 3-5 Werktage dauern. Ich habe dies angesichts der Verzögerung auch als Priorität markiert. Kann ich sonst noch etwas tun?" },
        { speaker: "customer", text: "Nein, das ist großartig. Vielen Dank für Ihre Hilfe!" },
        { speaker: "agent", text: "Gerne, Herr Mustermann. Sie erhalten den Upload-Link innerhalb der nächsten 10 Minuten. Ich melde mich persönlich bis Freitag bei Ihnen. Einen schönen Tag!" },
      ],
    },
    {
      id: "p2",
      title: "Policen-Upgrade – Familienabsicherung",
      customer: "Lisa Müller",
      date: "2026-02-16",
      duration: "08:47",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Hallo Frau Müller, vielen Dank für Ihren Anruf bei Ainsurance. Ich verstehe, Sie möchten über Ihre Lebensversicherung sprechen?" },
        { speaker: "customer", text: "Ja, ich habe kürzlich ein Baby bekommen und muss meinen Versicherungsschutz aktualisieren. Meine aktuelle Police deckt nur mich ab, aber ich möchte meinen Mann und mein Kind hinzufügen." },
        { speaker: "agent", text: "Herzlichen Glückwunsch zum Nachwuchs! Ihre aktuelle Police umfasst eine Risikolebensversicherung über 500.000 €. Für eine dreiköpfige Familie würde ich empfehlen, einige Optionen zu prüfen." },
        { speaker: "customer", text: "Was würden Sie vorschlagen? Ich möchte sicherstellen, dass sowohl mein Mann als auch meine Tochter abgesichert sind, falls mir etwas passiert." },
        { speaker: "agent", text: "Angesichts Ihres Immobilienkredits von 350.000 € und einem neuen Kind würde ich vorschlagen, die Deckung auf 650.000 € zu erhöhen. Wir können auch einen Familien-Zusatz hinzufügen, der Ihren Mann Thomas mit 200.000 € absichert. Der Kinderzusatz ist für Kinder unter 18 Jahren tatsächlich kostenlos." },
        { speaker: "customer", text: "Das klingt vernünftig. Wie viel mehr würde ich monatlich zahlen?" },
        { speaker: "agent", text: "Ihre aktuelle Prämie beträgt 45 €/Monat. Mit der erhöhten Deckung und dem Familienzusatz wären es ca. 72 €/Monat. Da Sie Nichtraucherin sind und keine Vorerkrankungen haben, qualifizieren Sie sich für unseren Vorzugstarif." },
        { speaker: "customer", text: "Das passt für mich. Können wir das jetzt erledigen?" },
        { speaker: "agent", text: "Selbstverständlich! Ich bereite die Änderungsdokumente vor. Sie erhalten sie digital zur elektronischen Unterschrift. Der neue Versicherungsschutz gilt ab dem Ersten des nächsten Monats. Ich aktualisiere auch die Begünstigte, um Ihre Tochter einzuschließen. Erledigt – Sie erhalten die Dokumente innerhalb einer Stunde!" },
      ],
    },
    {
      id: "p3",
      title: "Notfall – Unfall im Ausland",
      customer: "Tom Fischer",
      date: "2026-02-11",
      duration: "15:22",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Ainsurance Notfall-Hotline, hier ist Sarah. Wie kann ich Ihnen helfen?" },
        { speaker: "customer", text: "Hallo, ich rufe aus Thailand an. Ich hatte einen Motorradunfall und bin in einem Krankenhaus in Chiang Mai. Sie wollen, dass ich im Voraus bezahle, und ich habe nicht genug Geld. Meine Reiseversicherung sollte das abdecken." },
        { speaker: "agent", text: "Das tut mir leid zu hören, Herr Fischer. Lassen Sie mich Ihre Police sofort überprüfen... Ja, Ihre Reiseversicherung ist aktiv und deckt medizinische Notfälle einschließlich Verkehrsunfälle ab. In welchem Krankenhaus sind Sie?" },
        { speaker: "customer", text: "Chiang Mai RAM Hospital. Sie sagen, die Rechnung könnte etwa 150.000 Baht betragen, ungefähr 4.000 €. Ich habe ein gebrochenes Schlüsselbein und sie wollen operieren." },
        { speaker: "agent", text: "Ihre Police deckt bis zu 50.000 € an medizinischen Kosten im Ausland ab, das ist also vollständig abgedeckt. Ich kontaktiere das Krankenhaus direkt, um eine Kostenübernahmegarantie zu vereinbaren. Sie sollten NICHT aus eigener Tasche bezahlen. Können Sie jemanden von der Krankenhausabrechnung an das Telefon holen?" },
        { speaker: "customer", text: "Ja, ich hole die Krankenschwester... [Pause] ... Hier ist sie." },
        { speaker: "agent", text: "[Nach Gespräch mit dem Krankenhauspersonal] Herr Fischer, ich habe eine direkte Kostenübernahmegarantie mit dem Krankenhaus vereinbart. Die Behandlung wird ohne Vorauszahlung durchgeführt. Ich habe auch unseren lokalen Assistenzpartner in Thailand informiert – er schickt jemanden ins Krankenhaus, um Ihnen bei der Logistik zu helfen." },
        { speaker: "customer", text: "Gott sei Dank. Ich hatte wirklich Angst. Was ist mit der Nachbehandlung, wenn ich wieder in Deutschland bin?" },
        { speaker: "agent", text: "Die Nachbehandlung in Deutschland ist über Ihre reguläre Krankenversicherung abgedeckt. Ich dokumentiere alles, damit der Übergang nahtlos verläuft. Außerdem beinhaltet Ihre Police einen medizinischen Rücktransport – sobald die Ärzte Sie für reisefähig erklären, organisieren wir Ihren Flug nach Hause in einer komfortablen Sitzklasse. Ich rufe Sie morgen nochmal an, um nach Ihnen zu sehen. Bitte speichern Sie diese Fallnummer: TF-2026-0211." },
        { speaker: "customer", text: "Vielen Dank, Sarah. Ich bin wirklich dankbar für die Hilfe." },
        { speaker: "agent", text: "Gute Besserung, Herr Fischer. Konzentrieren Sie sich auf Ihre Genesung. Wir kümmern uns um alles andere. Rufen Sie jederzeit unter dieser Nummer an – sie ist rund um die Uhr erreichbar." },
      ],
    },
  ],
  es: [
    {
      id: "p1",
      title: "Disputa de Reclamo – Daño por Agua",
      customer: "Max Mustermann",
      date: "2026-02-14",
      duration: "12:34",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Buenas tardes, Sr. Mustermann. Veo que tiene un reclamo abierto por daños por agua en su propiedad. ¿Cómo puedo ayudarle hoy?" },
        { speaker: "customer", text: "Sí, mi reclamo fue rechazado y no entiendo por qué. La tubería se reventó en enero y causó daños significativos en mi sótano." },
        { speaker: "agent", text: "Entiendo su frustración. Permítame revisar su caso... Veo que el reclamo fue marcado inicialmente porque el informe de daños mencionaba 'ingreso gradual de agua', lo cual típicamente está excluido en el seguro de hogar estándar." },
        { speaker: "customer", text: "¡Pero no fue gradual! La tubería se reventó repentinamente durante la helada. Tengo fotos con marcas de tiempo." },
        { speaker: "agent", text: "Eso es muy útil. Si puede proporcionar esas fotos con marca de tiempo junto con un informe del plomero confirmando la rotura repentina, podemos reclasificar esto como un evento agudo. Voy a reabrir el reclamo ahora mismo." },
        { speaker: "customer", text: "Ya tengo la factura del plomero, dice claramente 'rotura de tubería por helada'. ¿Dónde debo enviar los documentos?" },
        { speaker: "agent", text: "Perfecto. Le enviaré un enlace de carga seguro a su correo electrónico justo después de esta llamada. Una vez que recibamos los documentos, la revisión debería tomar 3-5 días hábiles. También lo marqué como prioridad dado el retraso. ¿Hay algo más?" },
        { speaker: "customer", text: "No, ¡genial! ¡Gracias por su ayuda!" },
        { speaker: "agent", text: "De nada, Sr. Mustermann. Recibirá el enlace de carga en los próximos 10 minutos. Me comunicaré personalmente con usted antes del viernes. ¡Que tenga un buen día!" },
      ],
    },
    {
      id: "p2",
      title: "Actualización de Póliza – Cobertura Familiar",
      customer: "Lisa Müller",
      date: "2026-02-16",
      duration: "08:47",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Hola Sra. Müller, gracias por llamar a Ainsurance. Entiendo que le gustaría hablar sobre su póliza de seguro de vida." },
        { speaker: "customer", text: "Sí, recientemente tuve un bebé y necesito actualizar mi cobertura. Mi póliza actual solo me cubre a mí, pero quiero agregar a mi esposo y a mi hija." },
        { speaker: "agent", text: "¡Felicidades por la nueva adición! Mirando su póliza actual – tiene un seguro de vida a término de €500,000. Para una familia de tres, le recomendaría que veamos algunas opciones." },
        { speaker: "customer", text: "¿Qué sugeriría? Quiero asegurarme de que tanto mi esposo como mi hija estén protegidos si me pasa algo." },
        { speaker: "agent", text: "Dado su hipoteca de €350,000 y un nuevo hijo, sugeriría aumentar su cobertura a €650,000. También podemos agregar un suplemento familiar que cubra a su esposo Thomas por €200,000. El suplemento para niños es gratuito para menores de 18 años." },
        { speaker: "customer", text: "Suena razonable. ¿Cuánto más pagaría mensualmente?" },
        { speaker: "agent", text: "Su prima actual es €45/mes. Con la cobertura aumentada y el suplemento familiar, sería aproximadamente €72/mes. Como no fumadora y sin condiciones preexistentes, califica para nuestra tarifa preferencial." },
        { speaker: "customer", text: "Me funciona. ¿Podemos hacerlo ahora?" },
        { speaker: "agent", text: "¡Por supuesto! Prepararé los documentos de enmienda. Los recibirá digitalmente para firma electrónica. La nueva cobertura será efectiva desde el primero del próximo mes. También actualizaré la beneficiaria para incluir a su hija. ¡Listo – recibirá los documentos dentro de la hora!" },
      ],
    },
    {
      id: "p3",
      title: "Emergencia – Accidente en el Extranjero",
      customer: "Tom Fischer",
      date: "2026-02-11",
      duration: "15:22",
      status: "resolved",
      transcript: [
        { speaker: "agent", text: "Línea de emergencia de Ainsurance, habla Sarah. ¿Cómo puedo asistirle?" },
        { speaker: "customer", text: "Hola, estoy llamando desde Tailandia. Tuve un accidente de motocicleta y estoy en un hospital en Chiang Mai. Quieren que pague por adelantado y no tengo suficiente dinero. Mi seguro de viaje debería cubrir esto." },
        { speaker: "agent", text: "Lamento escuchar eso, Sr. Fischer. Permítame verificar su póliza inmediatamente... Sí, puedo ver que su seguro de viaje está activo y cubre emergencias médicas incluyendo accidentes de vehículos motorizados. ¿En qué hospital está?" },
        { speaker: "customer", text: "Chiang Mai RAM Hospital. Dicen que la factura podría ser alrededor de 150,000 Baht, unos €4,000. Tengo la clavícula rota y quieren operar." },
        { speaker: "agent", text: "Su póliza cubre hasta €50,000 en gastos médicos en el extranjero, así que esto está completamente cubierto. Contactaré al hospital directamente para organizar una garantía de pago. NO debe pagar de su bolsillo. ¿Puede poner a alguien del departamento de facturación del hospital al teléfono?" },
        { speaker: "customer", text: "Sí, buscaré a la enfermera... [pausa] ... Aquí está ella." },
        { speaker: "agent", text: "[Después de hablar con el personal del hospital] Sr. Fischer, he organizado una garantía de pago directa con el hospital. Procederán con su tratamiento sin requerir pago anticipado. También he notificado a nuestro socio de asistencia local en Tailandia – enviarán a alguien al hospital para ayudarle con la logística." },
        { speaker: "customer", text: "Gracias a Dios. Estaba realmente preocupado. ¿Qué pasa con el tratamiento de seguimiento cuando regrese a Alemania?" },
        { speaker: "agent", text: "El cuidado de seguimiento en Alemania está cubierto por su seguro de salud regular. Documentaré todo para que la transición sea perfecta. Además, su póliza incluye repatriación médica – una vez que los doctores le autoricen para viajar, organizaremos su vuelo a casa en clase confortable. Le llamaré mañana para ver cómo está. Por favor guarde este número de caso: TF-2026-0211." },
        { speaker: "customer", text: "Muchas gracias, Sarah. Realmente agradezco la ayuda." },
        { speaker: "agent", text: "Cuídese, Sr. Fischer. Concéntrese en recuperarse. Nosotros nos encargamos de todo lo demás. Llame a este número en cualquier momento – está disponible 24/7." },
      ],
    },
  ],
};

export default function CallProtocols() {
  const { locale } = useTranslation();
  const { t } = useTranslation();
  const protocols = DUMMY_PROTOCOLS[locale] || DUMMY_PROTOCOLS.en;
  const [selectedProtocol, setSelectedProtocol] = useState(null);

  if (selectedProtocol) {
    const proto = protocols.find((p) => p.id === selectedProtocol);
    if (!proto) return null;

    return (
      <div className="flex flex-col h-full">
        {/* Protocol detail header */}
        <div className="px-3 py-2.5 border-b border-gray-200 bg-white">
          <button
            onClick={() => setSelectedProtocol(null)}
            className="flex items-center gap-1.5 text-xs text-primary-600 hover:text-primary-700 mb-1"
          >
            <ArrowLeft className="w-3 h-3" />
            {t("protocols.back")}
          </button>
          <p className="text-sm font-medium text-gray-900 truncate">{proto.title}</p>
          <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-400">
            <span>{proto.customer}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" />{proto.duration}</span>
            <span>•</span>
            <span>{proto.date}</span>
          </div>
        </div>

        {/* Transcript */}
        <div className="flex-1 overflow-y-auto chat-scroll p-3">
          <div className="space-y-3">
            {proto.transcript.map((entry, i) => (
              <div key={i} className="flex gap-2">
                <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                  entry.speaker === "agent"
                    ? "bg-primary-100 text-primary-600"
                    : "bg-gray-100 text-gray-500"
                }`}>
                  {entry.speaker === "agent" ? <Bot className="w-3 h-3" /> : <User className="w-3 h-3" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-medium text-gray-400 uppercase mb-0.5">
                    {entry.speaker === "agent" ? t("protocols.agent") : t("protocols.customer")}
                  </p>
                  <p className="text-xs leading-relaxed text-gray-700 font-mono whitespace-pre-wrap">
                    {entry.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Resolution badge */}
          <div className="mt-4 p-2.5 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-green-600" />
              <span className="text-xs font-medium text-green-700">{t("protocols.resolved")}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Protocol list */}
      <div className="flex-1 overflow-y-auto chat-scroll">
        {protocols.map((proto) => (
          <button
            key={proto.id}
            onClick={() => setSelectedProtocol(proto.id)}
            className="w-full text-left px-3 py-3 border-b border-gray-100 hover:bg-white transition-colors group"
          >
            <div className="flex items-start gap-2.5">
              <div className="shrink-0 w-7 h-7 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mt-0.5">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{proto.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{proto.customer}</p>
                <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded bg-green-50 text-green-600">
                    <CheckCircle className="w-2.5 h-2.5" />
                    {t("protocols.resolved")}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10px] text-gray-400">
                    <Clock className="w-2.5 h-2.5" />
                    {proto.duration}
                  </span>
                  <span className="text-[10px] text-gray-400">{proto.date}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Footer hint */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <p className="text-[11px] text-gray-400 text-center">
          {t("protocols.hint")}
        </p>
      </div>
    </div>
  );
}
