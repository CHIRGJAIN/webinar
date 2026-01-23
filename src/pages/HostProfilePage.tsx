import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  BadgeCheck,
  Calendar,
  Globe,
  Linkedin,
  Share2,
  Star,
  Twitter,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EventCard } from "@/components/EventCard";
import { EventCardSkeletonGrid } from "@/components/Skeletons";
import { Seo } from "@/components/Seo";
import { getEventsByHost, getHost } from "@/lib/mockApi";
import { formatNumber, getInitials } from "@/lib/utils";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { toast } from "sonner";

export default function HostProfilePage() {
  const { username } = useParams();
  const [isFollowing, setIsFollowing] = useState(false);

  const { data: host, isLoading } = useQuery({
    queryKey: ["host", username],
    queryFn: () => (username ? getHost(username) : Promise.resolve(null)),
  });

  const { data: events } = useQuery({
    queryKey: ["host-events", host?.id],
    queryFn: () => (host ? getEventsByHost(host.id) : Promise.resolve([])),
    enabled: !!host?.id,
  });

  const upcomingEvents = useMemo(
    () => events?.filter((event) => event.status !== "ended") || [],
    [events],
  );

  const pastEvents = useMemo(
    () => events?.filter((event) => event.status === "ended") || [],
    [events],
  );

  if (isLoading) {
    return (
      <div className="container py-12">
        <EventCardSkeletonGrid count={4} />
      </div>
    );
  }

  if (!host) {
    return (
      <div className="container py-16">
        <Seo
          title="Host not found"
          description="This host profile is unavailable. Discover other expert hosts and live sessions on ScholarX."
          noIndex
          schema={[
            buildBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Hosts", path: "/explore" },
              { name: "Host not found", path: "/explore" },
            ]),
          ]}
        />
        <div className="card-elevated p-10 text-center">
          <h1 className="text-2xl font-semibold mb-2">Host not found</h1>
          <p className="text-muted-foreground mb-6">
            The host profile you are looking for does not exist.
          </p>
          <Link to="/explore">
            <Button>Explore events</Button>
          </Link>
        </div>
      </div>
    );
  }

  const socialLinks = [
    host.socials.twitter && {
      icon: Twitter,
      label: "Twitter",
      href: `https://twitter.com/${host.socials.twitter}`,
    },
    host.socials.linkedin && {
      icon: Linkedin,
      label: "LinkedIn",
      href: `https://linkedin.com/in/${host.socials.linkedin}`,
    },
    host.socials.website && {
      icon: Globe,
      label: "Website",
      href: host.socials.website,
    },
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; href: string }[];

  const handleFollow = () => {
    setIsFollowing((current) => !current);
    toast.success(isFollowing ? "Unfollowed host" : "Following host");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/hosts/${host.username}`);
    toast.success("Profile link copied to clipboard");
  };

  return (
    <div className="min-h-screen">
      <Seo
        title={`${host.name} | Host`}
        description={`${host.name}, ${host.title} at ${host.company}. Explore upcoming events and workshops hosted on ScholarX.`}
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Hosts", path: "/explore" },
            { name: host.name, path: `/hosts/${host.username}` },
          ]),
        ]}
      />
      <section className="relative overflow-hidden border-b bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container py-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] items-center">
            <div className="flex items-start gap-6">
              <Avatar className="h-20 w-20 md:h-24 md:w-24">
                <AvatarImage
                  src={host.avatar}
                  alt={`${host.name} avatar`}
                  loading="lazy"
                  decoding="async"
                />
                <AvatarFallback className="text-2xl">{getInitials(host.name)}</AvatarFallback>
              </Avatar>
              <div>
                <Breadcrumbs
                  items={[
                    { label: "Home", href: "/" },
                    { label: "Hosts", href: "/explore" },
                    { label: host.name },
                  ]}
                  className="mb-3"
                />
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="font-display text-2xl md:text-3xl font-bold">{host.name}</h1>
                  {host.verified && <BadgeCheck className="w-5 h-5 text-primary" />}
                </div>
                <p className="text-muted-foreground">
                  {host.title} at {host.company}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {host.badges.map((badge) => (
                    <Badge key={badge} variant="secondary">
                      {badge}
                    </Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-warning text-warning" />
                    {host.rating} ({host.reviewCount} reviews)
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {formatNumber(host.followerCount)} followers
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined {host.joinedAt}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 mt-6">
                  <Button onClick={handleFollow} className="bg-gradient-primary">
                    {isFollowing ? "Following" : "Follow"}
                  </Button>
                  <Button variant="outline" onClick={handleShare}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card-elevated p-4">
                <p className="text-sm text-muted-foreground">Events hosted</p>
                <p className="text-2xl font-semibold">{host.eventCount}</p>
              </div>
              <div className="card-elevated p-4">
                <p className="text-sm text-muted-foreground">Total attendees</p>
                <p className="text-2xl font-semibold">{formatNumber(host.totalAttendees)}</p>
              </div>
            </div>
          </div>
          {socialLinks.length > 0 && (
            <div className="flex flex-wrap gap-3 mt-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container py-12">
        <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-8">
            <div className="card-elevated p-6">
              <h2 className="text-xl font-semibold mb-3">About {host.name}</h2>
              <p className="text-muted-foreground leading-relaxed">{host.bio}</p>
            </div>

            <Tabs defaultValue="upcoming">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Events</h2>
                <TabsList>
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                  <TabsTrigger value="past">Past</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="upcoming">
                {upcomingEvents.length ? (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {upcomingEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                ) : (
                  <div className="card-elevated p-8 text-center">
                    <p className="text-muted-foreground">No upcoming events right now.</p>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="past">
                {pastEvents.length ? (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {pastEvents.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                ) : (
                  <div className="card-elevated p-8 text-center">
                    <p className="text-muted-foreground">No past events yet.</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>

          <aside className="space-y-6">
            <div className="card-elevated p-6">
              <h3 className="font-semibold mb-3">Host specialties</h3>
              <div className="flex flex-wrap gap-2">
                {host.badges.map((badge) => (
                  <Badge key={badge} variant="secondary">
                    {badge}
                  </Badge>
                ))}
              </div>
              <div className="mt-4">
                <Link to="/explore">
                  <Button variant="outline" className="w-full">
                    Explore all hosts
                  </Button>
                </Link>
              </div>
            </div>
            <div className="card-elevated p-6">
              <h3 className="font-semibold mb-3">Quick stats</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Avg rating</span>
                  <span className="font-medium text-foreground">{host.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Followers</span>
                  <span className="font-medium text-foreground">
                    {formatNumber(host.followerCount)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Events hosted</span>
                  <span className="font-medium text-foreground">{host.eventCount}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
