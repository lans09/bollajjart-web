import { getSiteSettings } from "@/lib/db";
import { SettingsForm } from "./SettingsForm";

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
    const settings = await getSiteSettings();

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-serif">Settings</h1>

            <div className="bg-white p-8 border border-charcoal/10 space-y-6">
                <h2 className="text-lg font-medium">Homepage Hero</h2>
                <SettingsForm initialSettings={settings} />
            </div>
        </div>
    );
}
