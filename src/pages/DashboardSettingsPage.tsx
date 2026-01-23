import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Seo } from "@/components/Seo";
import { useAppStore, useAuthStore, useUiStore } from "@/store";

export default function DashboardSettingsPage() {
  const { user, isAuthenticated } = useAuthStore();
  const { theme, toggleTheme } = useAppStore();
  const { openAuthDialog } = useUiStore();

  const [displayName, setDisplayName] = useState(user?.name || "");
  const [bio, setBio] = useState("");
  const [timezone, setTimezone] = useState("America/New_York");
  const [language, setLanguage] = useState("en");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [productUpdates, setProductUpdates] = useState(false);

  if (!isAuthenticated || !user) {
    return (
      <div className="container py-16">
        <Seo
          title="Account settings"
          description="Update your profile, preferences, and notifications on ScholarX."
          noIndex
        />
        <div className="card-elevated p-12 text-center">
          <h1 className="text-2xl font-semibold mb-2">Log in to update settings</h1>
          <p className="text-muted-foreground mb-6">
            Customize your profile, preferences, and notification settings.
          </p>
          <Button className="bg-gradient-primary" onClick={() => openAuthDialog("login")}>
            Log in
          </Button>
        </div>
      </div>
    );
  }

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    toast.success("Settings saved");
  };

  return (
    <div className="min-h-screen">
      <Seo
        title="Account settings"
        description="Update your profile, preferences, and notifications on ScholarX."
        noIndex
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-10">
          <h1 className="font-display text-3xl font-bold mb-2">Account settings</h1>
          <p className="text-muted-foreground">
            Update your profile details and learning preferences.
          </p>
        </div>
      </section>

      <section className="container py-12">
        <form onSubmit={handleSave} className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            <div className="card-elevated p-6 space-y-4">
              <h2 className="text-lg font-semibold">Profile</h2>
              <div className="space-y-2">
                <Label htmlFor="displayName">Display name</Label>
                <Input
                  id="displayName"
                  value={displayName}
                  onChange={(eventChange) => setDisplayName(eventChange.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={user.email} disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={bio}
                  onChange={(eventChange) => setBio(eventChange.target.value)}
                  placeholder="Tell attendees what you are excited about."
                  rows={4}
                />
              </div>
            </div>

            <div className="card-elevated p-6 space-y-4">
              <h2 className="text-lg font-semibold">Preferences</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern Time</SelectItem>
                      <SelectItem value="America/Chicago">Central Time</SelectItem>
                      <SelectItem value="America/Denver">Mountain Time</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Dark mode</p>
                  <p className="text-sm text-muted-foreground">
                    Toggle the interface theme.
                  </p>
                </div>
                <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card-elevated p-6 space-y-4">
              <h2 className="text-lg font-semibold">Notifications</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email reminders</p>
                  <p className="text-sm text-muted-foreground">
                    Get reminders before your events start.
                  </p>
                </div>
                <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Product updates</p>
                  <p className="text-sm text-muted-foreground">
                    Receive news about new features.
                  </p>
                </div>
                <Switch checked={productUpdates} onCheckedChange={setProductUpdates} />
              </div>
            </div>

            <div className="card-elevated p-6">
              <h2 className="text-lg font-semibold mb-3">Save changes</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Review your changes and update your account settings.
              </p>
              <Button type="submit" className="w-full bg-gradient-primary">
                Save settings
              </Button>
            </div>
          </aside>
        </form>
      </section>
    </div>
  );
}
