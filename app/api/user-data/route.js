import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const kvNummer = searchParams.get("kvNummer");

        if (!kvNummer) {
            return NextResponse.json(
                { error: "KV-Nummer erforderlich" },
                { status: 400 }
            );
        }

        const dataDir = path.join(process.cwd(), "data");

        // Load all data files
        const contracts = JSON.parse(
            fs.readFileSync(path.join(dataDir, "contracts.json"), "utf-8")
        );
        const mails = JSON.parse(
            fs.readFileSync(path.join(dataDir, "mails.json"), "utf-8")
        );
        const timeline = JSON.parse(
            fs.readFileSync(path.join(dataDir, "timeline.json"), "utf-8")
        );

        // Filter by kvNummer
        const userContracts = contracts.filter((c) => c.kvNummer === kvNummer);
        const userMails = mails.filter((m) => m.kvNummer === kvNummer);
        const userTimeline = timeline
            .filter((t) => t.kvNummer === kvNummer)
            .sort((a, b) => new Date(b.date) - new Date(a.date));

        return NextResponse.json({
            contracts: userContracts,
            mails: userMails,
            timeline: userTimeline,
        });
    } catch (error) {
        console.error("Data loading error:", error);
        return NextResponse.json(
            { error: "Interner Serverfehler" },
            { status: 500 }
        );
    }
}
