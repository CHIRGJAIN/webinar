import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Heart, Ticket, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EventCard } from "@/components/EventCard";
import { EventCardSkeletonGrid } from "@/components/Skeletons";
import { Seo } from "@/components/Seo";
import { listEvents } from "@/lib/mockApi";
import { formatEventDate, formatPrice } from "@/lib/utils";
import { useAuthStore, useUiStore, useUserDataStore } from "@/store";
import { Event } from "@/types";

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const { openAuthDialog } = useUiStore();
  const { registrations, purchases, wishlist, recentlyViewed } = useUserDataStore();

  const { data: eventsData, isLoading } = useQuery({
    queryKey: ["all-events"],
    queryFn: () => listEvents(undefined, "relevance", 1, 200),
  });

  const eventsById = useMemo(() => {
    const map = new Map<string, Event>();
    eventsData?.events.forEach((event) => map.set(event.id, event));
    return map;
  }, [eventsData]);

  const registeredEvents = useMemo(
    () => registrations.map((item) => eventsById.get(item.eventId)).filter(Boolean),
    [registrations, eventsById],
  );

  const upcomingRegistrations = useMemo(
    () => registeredEvents.filter((event) => event && event.status !== "ended"),
    [registeredEvents],
  );

  const wishlistedEvents = useMemo(
    () => wishlist.map((eventId) => eventsById.get(eventId)).filter(Boolean),
    [wishlist, eventsById],
  );

  const viewedEvents = useMemo(
    () => recentlyViewed.map((eventId) => eventsById.get(eventId)).filter(Boolean),
    [recentlyViewed, eventsById],
  );

  const totalSpend = purchases.reduce((sum, purchase) => sum + purchase.amount, 0);

  if (!isAuthenticated || !user) {
    return (
      <div className="container py-16">
        <Seo
          title="Dashboard"
          description="Manage your registrations, saved events, and purchases on ScholarX."
          noIndex
        />
        <div className="card-elevated p-12 text-center">
          <h1 className="text-2xl font-semibold mb-2">Log in to view your dashboard</h1>
          <p className="text-muted-foreground mb-6">
            Keep track of your registrations, purchases, and saved events.
          </p>
          <Button className="bg-gradient-primary" onClick={() => openAuthDialog("login")}>
            Log in
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Seo
        title="Dashboard"
        description="Manage your learning schedule, saved events, and purchases on ScholarX."
        noIndex
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-10 md:py-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <Badge variant="outline" className="mb-2">
                Dashboard
              </Badge>
              <h1 className="font-display text-3xl font-bold mb-2">Welcome back, {user.name}</h1>
              <p className="text-muted-foreground">
                Manage your learning schedule, saved events, and purchases.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/explore">
                <Button variant="outline">Explore events</Button>
              </Link>
              <Link to="/host/events/new">
                <Button className="bg-gradient-primary">Host an event</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12 space-y-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card-elevated p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Registrations</p>
                <p className="text-2xl font-semibold">{registrations.length}</p>
              </div>
            </div>
          </div>
          <div className="card-elevated p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <Ticket className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tickets purchased</p>
                <p className="text-2xl font-semibold">{purchases.length}</p>
              </div>
            </div>
          </div>
          <div className="card-elevated p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10 text-success">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Wishlist</p>
                <p className="text-2xl font-semibold">{wishlist.length}</p>
              </div>
            </div>
          </div>
          <div className="card-elevated p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-muted text-foreground">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total spend</p>
                <p className="text-2xl font-semibold">{formatPrice(totalSpend)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Upcoming registrations</h2>
                <Link to="/explore">
                  <Button variant="ghost" size="sm">
                    Find more events
                  </Button>
                </Link>
              </div>
              {isLoading ? (
                <EventCardSkeletonGrid count={3} />
              ) : upcomingRegistrations.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {upcomingRegistrations.map((event) => (
                    <EventCard key={event?.id} event={event!} variant="compact" />
                  ))}
                </div>
              ) : (
                <div className="card-elevated p-8 text-center">
                  <p className="text-muted-foreground">
                    You have no upcoming registrations.
                  </p>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-4">Wishlist</h2>
              {isLoading ? (
                <EventCardSkeletonGrid count={3} />
              ) : wishlistedEvents.length ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {wishlistedEvents.map((event) => (
                    <EventCard key={event?.id} event={event!} />
                  ))}
                </div>
              ) : (
                <div className="card-elevated p-8 text-center">
                  <p className="text-muted-foreground">Save events to revisit them later.</p>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card-elevated p-6">
              <h3 className="font-semibold mb-3">Purchases</h3>
              {purchases.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No paid tickets yet. Explore premium workshops and conferences.
                </p>
              ) : (
                <div className="space-y-4">
                  {purchases.map((purchase) => {
                    const event = eventsById.get(purchase.eventId);
                    if (!event) return null;
                    return (
                      <div key={purchase.id} className="border-b pb-3 last:border-b-0">
                        <p className="text-sm font-medium">{event.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatEventDate(event.startDate, false)}
                        </p>
                        <p className="text-sm font-semibold mt-1">
                          {formatPrice(purchase.amount, purchase.currency)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="card-elevated p-6">
              <h3 className="font-semibold mb-3">Recently viewed</h3>
              {viewedEvents.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Start browsing to see your recently viewed events.
                </p>
              ) : (
                <div className="space-y-3">
                  {viewedEvents.slice(0, 3).map((event) => (
                    <EventCard key={event?.id} event={event!} variant="compact" />
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
