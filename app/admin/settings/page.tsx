import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-serif">Settings</h1>

            <div className="bg-white p-8 border border-charcoal/10 space-y-6">
                <h2 className="text-lg font-medium">WhatsApp Configuration</h2>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <input
                        type="text"
                        defaultValue="+1234567890"
                        className="w-full h-10 px-3 border border-charcoal/20"
                        disabled // Mock implementation
                    />
                    <p className="text-xs text-charcoal/50">This is a placeholder for the verified phone number.</p>
                </div>
                <Button disabled>Update Settings</Button>
            </div>

            <div className="bg-white p-8 border border-charcoal/10 space-y-6">
                <h2 className="text-lg font-medium">Tag Management</h2>
                <p className="text-sm text-charcoal/60">
                    Tags are currently managed directly within artworks.
                    Centralized tag management coming soon.
                </p>
            </div>
        </div>
    );
}
