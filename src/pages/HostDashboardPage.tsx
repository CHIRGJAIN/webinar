import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Plus, Users, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Seo } from "@/components/Seo";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getEventsByHost, listHosts } from "@/lib/mockApi";
import { formatEventDate, formatPrice } from "@/lib/utils";
import { useAuthStore, useUiStore } from "@/store";

export default function HostDashboardPage() {
  const { user, isAuthenticated } = useAuthStore();
  const { openAuthDialog } = useUiStore();
  const isHost = user?.role === "host" || user?.role === "admin";

  const { data: hosts } = useQuery({
    queryKey: ["hosts"],
    queryFn: listHosts,
    enabled: isHost,
  });

  const selectedHost = hosts?.[0];

  const { data: hostEvents = [] } = useQuery({
    queryKey: ["host-dashboard-events", selectedHost?.id],
    queryFn: () => (selectedHost ? getEventsByHost(selectedHost.id) : Promise.resolve([])),
    enabled: !!selectedHost?.id,
  });

  const upcomingEvents = useMemo(
    () => hostEvents.filter((event) => event.status !== "ended"),
    [hostEvents],
  );

  const totalRegistrations = hostEvents.reduce((sum, event) => sum + event.registeredCount, 0);
  const estimatedRevenue = hostEvents.reduce((sum, event) => {
    if (event.pricing.type === "paid") {
      const price = event.pricing.tiers?.[0]?.price || 0;
      return sum + price * event.registeredCount;
    }
    return sum;
  }, 0);

  if (!isAuthenticated || !user) {
    return (
      <div className="container py-16">
        <Seo
          title="Host dashboard"
          description="Manage hosted events, registrations, and revenue on ScholarX."
          noIndex
        />
        <div className="card-elevated p-12 text-center">
          <h1 className="text-2xl font-semibold mb-2">Log in to manage your events</h1>
          <p className="text-muted-foreground mb-6">
            Host dashboards are available for event organizers.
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
          title="Host dashboard"
          description="Host dashboards are available for organizers on ScholarX."
          noIndex
        />
        <div className="card-elevated p-12 text-center">
          <h1 className="text-2xl font-semibold mb-2">Host access required</h1>
          <p className="text-muted-foreground mb-6">
            Switch to a host role to manage events and track performance.
          </p>
          <Link to="/for-organizations">
            <Button className="bg-gradient-primary">Learn about hosting</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Seo
        title="Host dashboard"
        description="Track hosted events, registrations, and revenue on ScholarX."
        noIndex
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-10 md:py-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <Badge variant="outline" className="mb-2">
                Host dashboard
              </Badge>
              <h1 className="font-display text-3xl font-bold mb-2">
                {selectedHost?.name || "Host overview"}
              </h1>
              <p className="text-muted-foreground">
                Track registrations, revenue, and upcoming sessions.
              </p>
            </div>
            <Link to="/host/events/new">
              <Button className="bg-gradient-primary gap-2">
                <Plus className="w-4 h-4" />
                Create new event
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-12 space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card-elevated p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Upcoming events</p>
                <p className="text-2xl font-semibold">{upcomingEvents.length}</p>
              </div>
            </div>
          </div>
          <div className="card-elevated p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total registrations</p>
                <p className="text-2xl font-semibold">{totalRegistrations}</p>
              </div>
            </div>
          </div>
          <div className="card-elevated p-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10 text-success">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated revenue</p>
                <p className="text-2xl font-semibold">{formatPrice(estimatedRevenue)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card-elevated p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Upcoming sessions</h2>
            <Link to="/host/events/new">
              <Button variant="ghost" size="sm">
                Schedule event
              </Button>
            </Link>
          </div>
          {upcomingEvents.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Registrations</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell className="font-medium">{event.title}</TableCell>
                    <TableCell>{formatEventDate(event.startDate, false)}</TableCell>
                    <TableCell>{event.registeredCount}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{event.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-sm text-muted-foreground">
              No upcoming events scheduled yet.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
