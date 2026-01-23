import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Seo } from "@/components/Seo";
import { listCategories } from "@/lib/mockApi";
import { useAuthStore, useUiStore } from "@/store";
import { EventFormat, PlatformType } from "@/types";

const formatOptions: { value: EventFormat; label: string }[] = [
  { value: "webinar", label: "Webinar" },
  { value: "workshop", label: "Workshop" },
  { value: "conference", label: "Conference" },
  { value: "meeting", label: "Meeting" },
  { value: "recording", label: "Recording" },
];

const platformOptions: { value: PlatformType; label: string }[] = [
  { value: "zoom", label: "Zoom" },
  { value: "google-meet", label: "Google Meet" },
  { value: "custom", label: "Custom" },
  { value: "in-person", label: "In person" },
];

export default function HostEventCreatePage() {
  const { user, isAuthenticated } = useAuthStore();
  const { openAuthDialog } = useUiStore();
  const isHost = user?.role === "host" || user?.role === "admin";
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: listCategories,
    enabled: isHost,
  });

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [format, setFormat] = useState<EventFormat>("webinar");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState("60");
  const [capacity, setCapacity] = useState("200");
  const [priceType, setPriceType] = useState<"free" | "paid">("free");
  const [price, setPrice] = useState("0");
  const [platform, setPlatform] = useState<PlatformType>("zoom");
  const [platformLink, setPlatformLink] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  if (!isAuthenticated || !user) {
    return (
      <div className="container py-16">
        <Seo
          title="Create an event"
          description="Create a new webinar, workshop, or conference on ScholarX."
          noIndex
        />
        <div className="card-elevated p-12 text-center">
          <h1 className="text-2xl font-semibold mb-2">Log in to host events</h1>
          <p className="text-muted-foreground mb-6">
            Create a host account to schedule and manage live sessions.
          </p>
          <Button className="bg-gradient-primary" onClick={() => openAuthDialog("login")}>
            Log in
          </Button>
        </div>
      </div>
    );
  }

  if (!isHost) {
    return (
      <div className="container py-16">
        <Seo
          title="Create an event"
          description="Host access is required to publish events on ScholarX."
          noIndex
        />
        <div className="card-elevated p-12 text-center">
          <h1 className="text-2xl font-semibold mb-2">Host access required</h1>
          <p className="text-muted-foreground mb-6">
            Switch to a host role to publish events and manage registrations.
          </p>
          <Link to="/for-organizations">
            <Button className="bg-gradient-primary">Learn about hosting</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    toast.success("Event draft saved");
  };

  return (
    <div className="min-h-screen">
      <Seo
        title="Create an event"
        description="Build a new webinar, workshop, or conference event on ScholarX."
        noIndex
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-10">
          <h1 className="font-display text-3xl font-bold mb-2">Create a new event</h1>
          <p className="text-muted-foreground">
            Fill out the details below to launch your next session.
          </p>
        </div>
      </section>

      <section className="container py-12">
        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            <div className="card-elevated p-6 space-y-4">
              <h2 className="text-lg font-semibold">Event details</h2>
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(eventChange) => setTitle(eventChange.target.value)}
                  placeholder="e.g. Building AI-driven products"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input
                  id="subtitle"
                  value={subtitle}
                  onChange={(eventChange) => setSubtitle(eventChange.target.value)}
                  placeholder="Short summary for the event card"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={categoryId} onValueChange={setCategoryId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories?.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Format</Label>
                  <Select value={format} onValueChange={(value) => setFormat(value as EventFormat)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      {formatOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={description}
                  onChange={(eventChange) => setDescription(eventChange.target.value)}
                  placeholder="Describe what attendees will learn."
                  rows={5}
                />
              </div>
            </div>

            <div className="card-elevated p-6 space-y-4">
              <h2 className="text-lg font-semibold">Schedule</h2>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={startDate}
                    onChange={(eventChange) => setStartDate(eventChange.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Start time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={startTime}
                    onChange={(eventChange) => setStartTime(eventChange.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    min="15"
                    value={duration}
                    onChange={(eventChange) => setDuration(eventChange.target.value)}
                  />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="capacity">Capacity</Label>
                  <Input
                    id="capacity"
                    type="number"
                    min="10"
                    value={capacity}
                    onChange={(eventChange) => setCapacity(eventChange.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    value={tags}
                    onChange={(eventChange) => setTags(eventChange.target.value)}
                    placeholder="AI, leadership, product"
                  />
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card-elevated p-6 space-y-4">
              <h2 className="text-lg font-semibold">Pricing</h2>
              <div className="space-y-2">
                <Label>Price type</Label>
                <Select value={priceType} onValueChange={(value) => setPriceType(value as "free" | "paid")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select pricing" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {priceType === "paid" && (
                <div className="space-y-2">
                  <Label htmlFor="price">Ticket price (USD)</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    value={price}
                    onChange={(eventChange) => setPrice(eventChange.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="card-elevated p-6 space-y-4">
              <h2 className="text-lg font-semibold">Platform</h2>
              <div className="space-y-2">
                <Label>Platform</Label>
                <Select value={platform} onValueChange={(value) => setPlatform(value as PlatformType)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent>
                    {platformOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="platformLink">Meeting link or address</Label>
                <Input
                  id="platformLink"
                  value={platformLink}
                  onChange={(eventChange) => setPlatformLink(eventChange.target.value)}
                  placeholder="https://zoom.us/j/..."
                />
              </div>
            </div>

            <div className="card-elevated p-6">
              <h2 className="text-lg font-semibold mb-3">Publish event</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Save your draft and review before publishing.
              </p>
              <Button type="submit" className="w-full bg-gradient-primary">
                Save draft
              </Button>
            </div>
          </aside>
        </form>
      </section>
    </div>
  );
}
