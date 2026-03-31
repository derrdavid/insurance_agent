import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request) {
    try {
        const { kvNummer, password } = await request.json();

        if (!kvNummer || !password) {
            return NextResponse.json(
                { error: "KV-Nummer und Passwort erforderlich" },
                { status: 400 }
            );
        }

        const usersPath = path.join(process.cwd(), "data", "users.json");
        const usersData = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

        const user = usersData.find(
            (u) => u.kvNummer === kvNummer && u.password === password
        );

        if (!user) {
            return NextResponse.json(
                { error: "Ungültige KV-Nummer oder Passwort" },
                { status: 401 }
            );
        }

        // Return user data without password
        const { password: _, ...userData } = user;
        return NextResponse.json({ user: userData });
    } catch (error) {
        console.error("Auth error:", error);
        return NextResponse.json(
            { error: "Interner Serverfehler" },
            { status: 500 }
        );
    }
}
