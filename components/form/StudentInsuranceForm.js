"use client";

import { useApp } from "@/context/AppContext";
import { useTranslation } from "@/context/LanguageContext";
import { CheckSquare, Square } from "lucide-react";

// Helper component for the inline text blanks
function InlineBlank({ value, isHighlighted, widthClass = "w-48", label }) {
    return (
        <span
            className={`inline-block border-b border-gray-900 border-dashed pb-0 px-1 mx-1 font-mono text-sm align-bottom transition-all duration-500 overflow-hidden whitespace-nowrap text-ellipsis ${widthClass} ${isHighlighted
                ? "bg-primary-100 text-primary-900 animate-pulse border-primary-500"
                : value
                    ? "text-gray-900"
                    : "text-transparent"
                }`}
        >
            {value || label || "····························"}
        </span>
    );
}

// Helper component for right-aligned label block (like the top right Header)
function HeaderBlockField({ label, value, isHighlighted }) {
    return (
        <div className="mb-3 border-b border-gray-400 pb-1">
            <div
                className={`min-h-[20px] font-mono text-sm transition-all duration-500 ${isHighlighted
                    ? "bg-primary-100 text-primary-900 animate-pulse"
                    : value
                        ? "text-gray-900"
                        : "text-transparent"
                    }`}
            >
                {value || " "}
            </div>
            <div className="text-[9px] font-mono text-gray-500 tracking-wider">
                {label}
            </div>
        </div>
    );
}

// Helper component for Yes/No Checkboxes
function YesNoRadio({ label, isYes, value, isHighlighted }) {
    const isChecked = value !== undefined && value !== null
        ? String(value).toLowerCase() === (isYes ? "ja" : "nein")
        : false;

    return (
        <label className={`inline-flex items-center cursor-pointer group mr-4 transition-all duration-500 ${isHighlighted && value !== undefined ? "text-primary-600 animate-pulse" : ""}`}>
            {isChecked ? (
                <CheckSquare className="w-4 h-4 mr-1.5 text-gray-800" />
            ) : (
                <Square className="w-4 h-4 mr-1.5 text-gray-400 group-hover:text-gray-600" />
            )}
            <span className="font-mono text-sm">{label}</span>
        </label>
    );
}

export default function StudentInsuranceForm() {
    const { studentFormData } = useApp();
    const { t } = useTranslation();
    const data = studentFormData || {};
    const hl = data._lastUpdated; // highlighted field

    return (
        <div className="h-full flex flex-col bg-stone-100">
            {/* Form Header */}
            <div className="px-4 py-3 border-b border-gray-300 bg-white flex items-center gap-3 font-mono shadow-sm z-10">
                <span className="text-xl opacity-80">📄</span>
                <div>
                    <h3 className="text-sm font-bold text-gray-800 tracking-wide">
                        {t("student_form.title")}
                    </h3>
                    <p className="text-[10px] text-gray-500">
                        Ainsurance GmbH · Formular-Nr. ANT-2026-STU
                    </p>
                </div>
            </div>

            {/* Paper Document Body */}
            <div className="flex-1 overflow-y-auto chat-scroll py-8 px-4">
                <div className="max-w-[700px] mx-auto bg-[#faf8f5] shadow-md border border-gray-200 p-10 min-h-[900px] text-gray-900">

                    {/* Top Header Section (Left: Logo/Text, Right: User Details) */}
                    <div className="flex justify-between items-start mb-16">
                        <div className="w-1/2 pt-16">
                            <h1 className="text-xl font-bold font-serif leading-tight text-gray-900">
                                Krankenversicherung bei der<br />
                                Ainsurance - Die Gesundheitskasse<br />
                                80802 München
                            </h1>
                        </div>
                        <div className="w-5/12 ml-8 pt-4">
                            <HeaderBlockField
                                label="Vorname und Name"
                                value={data.firstName && data.lastName ? `${data.firstName} ${data.lastName}` : (data.firstName || data.lastName)}
                                isHighlighted={hl === "firstName" || hl === "lastName"}
                            />
                            <HeaderBlockField
                                label="Straße und Hausnummer"
                                value={data.street}
                                isHighlighted={hl === "street"}
                            />
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <HeaderBlockField
                                        label="PLZ und Wohnort"
                                        value={data.zip && data.city ? `${data.zip} ${data.city}` : (data.zip || data.city)}
                                        isHighlighted={hl === "zip" || hl === "city"}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <HeaderBlockField
                                        label="E-Mail"
                                        value={data.email}
                                        isHighlighted={hl === "email"}
                                    />
                                </div>
                                <div className="flex-1">
                                    <HeaderBlockField
                                        label="Geburtsdatum"
                                        value={data.dateOfBirth}
                                        isHighlighted={hl === "dateOfBirth"}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Title */}
                    <h2 className="text-xl font-bold font-serif mb-8 text-gray-900">
                        Antrag auf Studentische Krankenversicherung
                    </h2>

                    {/* Inline Form Flow */}
                    <div className="space-y-6 text-base font-serif leading-relaxed text-gray-800">

                        {/* Block 1: Intro */}
                        <div>
                            Ich beantrage ab dem
                            <InlineBlank value={data.startDate} isHighlighted={hl === "startDate"} widthClass="w-32" />
                            Versicherungsschutz im Tarif
                            <InlineBlank value={data.tariff} isHighlighted={hl === "tariff"} widthClass="w-32" />
                            mit der Option
                            <InlineBlank value={data.extras} isHighlighted={hl === "extras"} widthClass="w-48" />.
                        </div>

                        {/* Block 2: University */}
                        <div>
                            Ich bin aktuell als Student/in an der
                            <InlineBlank value={data.university} isHighlighted={hl === "university"} widthClass="w-56" />
                            im Studiengang
                            <InlineBlank value={data.studyProgram} isHighlighted={hl === "studyProgram"} widthClass="w-48" />
                            im
                            <InlineBlank value={data.semester} isHighlighted={hl === "semester"} widthClass="w-16" />
                            Fachsemester eingeschrieben. Meine Matrikelnummer lautet
                            <InlineBlank value={data.matriculation} isHighlighted={hl === "matriculation"} widthClass="w-32" />.
                        </div>

                        {/* Block 3: Nationality & Previous Insurance */}
                        <div>
                            Meine Staatsangehörigkeit ist
                            <InlineBlank value={data.nationality} isHighlighted={hl === "nationality"} widthClass="w-40" />.
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-300 pt-6 mt-6">
                            <span>Besteht oder bestand in den letzten 12 Monaten eine Versicherung?</span>
                            <div className="flex">
                                <YesNoRadio label="nein" isYes={false} value={data.previousInsurer ? "ja" : undefined} isHighlighted={hl === "previousInsurer"} />
                                <YesNoRadio label="ja" isYes={true} value={data.previousInsurer ? "ja" : undefined} isHighlighted={hl === "previousInsurer"} />
                            </div>
                        </div>

                        {data.previousInsurer && (
                            <div className="pl-4 mt-2 mb-6">
                                Falls ja, bei welcher Versicherung:
                                <InlineBlank value={data.previousInsurer} isHighlighted={hl === "previousInsurer"} widthClass="w-48" label="Name der Kasse" />
                                und unter welcher Versicherungsnummer:
                                <InlineBlank value={data.previousNumber} isHighlighted={hl === "previousNumber"} widthClass="w-40" />.
                            </div>
                        )}

                        {/* Block 4: Health Questions */}
                        <div className="flex items-center justify-between border-t border-gray-300 pt-6 mt-6">
                            <span>Liegen bei Ihnen Vorerkrankungen vor?</span>
                            <div className="flex">
                                <YesNoRadio label="nein" isYes={false} value={data.preExisting ? "ja" : undefined} isHighlighted={hl === "preExisting"} />
                                <YesNoRadio label="ja" isYes={true} value={data.preExisting ? "ja" : undefined} isHighlighted={hl === "preExisting"} />
                            </div>
                        </div>
                        {data.preExisting && (
                            <div className="pl-4 mt-2">
                                Bitte spezifizieren:
                                <InlineBlank value={data.preExisting} isHighlighted={hl === "preExisting"} widthClass="w-3/4" />
                            </div>
                        )}

                        <div className="flex items-center justify-between mt-4">
                            <span>Nehmen Sie regelmäßig Medikamente ein?</span>
                            <div className="flex">
                                <YesNoRadio label="nein" isYes={false} value={data.medications ? "ja" : undefined} isHighlighted={hl === "medications"} />
                                <YesNoRadio label="ja" isYes={true} value={data.medications ? "ja" : undefined} isHighlighted={hl === "medications"} />
                            </div>
                        </div>
                        {data.medications && (
                            <div className="pl-4 mt-2">
                                Welche Medikamente:
                                <InlineBlank value={data.medications} isHighlighted={hl === "medications"} widthClass="w-3/4" />
                            </div>
                        )}


                        {/* Block 5: Payment */}
                        <div className="border-t border-gray-300 pt-6 mt-6 space-y-4">
                            <p className="font-bold text-sm font-sans mb-2 uppercase tracking-wide">SEPA-Lastschriftmandat</p>
                            <div>
                                Ich ermächtige die Ainsurance GmbH, fällige Beiträge von meinem Konto
                                <InlineBlank value={data.iban} isHighlighted={hl === "iban"} widthClass="w-64" label="IBAN" />
                                einzuziehen. Kontoinhaber ist
                                <InlineBlank value={data.accountHolder} isHighlighted={hl === "accountHolder"} widthClass="w-48" />.
                            </div>
                        </div>

                    </div>

                    {/* Signature Area */}
                    <div className="mt-16 pt-12 flex justify-between">
                        <div className="w-5/12">
                            <div className="border-b border-gray-900 border-dashed pb-1 font-mono text-sm text-gray-800 text-center min-h-[24px]">
                                {data.city ? `${data.city}, ${new Date().toLocaleDateString("de-DE")}` : ""}
                            </div>
                            <p className="text-[10px] font-mono text-gray-500 mt-1 text-center">
                                Ort, Datum
                            </p>
                        </div>
                        <div className="w-5/12">
                            <div className="border-b border-gray-900 border-dashed pb-1 font-mono text-sm text-gray-800 text-center min-h-[24px] font-serif italic">
                                {data.firstName && data.lastName ? `${data.firstName} ${data.lastName}` : ""}
                            </div>
                            <p className="text-[10px] font-mono text-gray-500 mt-1 text-center">
                                Unterschrift
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 text-[9px] font-sans text-gray-400">
                        * Die Angaben sind freiwillig. Ihre Daten werden gemäß § 6 Abs. 1 lit. b DSGVO zur Durchführung vorvertraglicher Maßnahmen sowie zur Vertragserfüllung verarbeitet.
                    </div>

                </div>
            </div>
        </div>
    );
}
