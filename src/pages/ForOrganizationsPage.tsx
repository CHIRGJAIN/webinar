import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChartLine, Globe, ShieldCheck, Users } from "lucide-react";
import { Seo } from "@/components/Seo";
import { buildBreadcrumbSchema } from "@/lib/seo";

const features = [
  {
    title: "Enterprise-ready security",
    description: "SSO, role-based access, and compliance controls for large teams.",
    icon: ShieldCheck,
  },
  {
    title: "Global scale",
    description: "Host thousands of attendees with regional streaming and CDN delivery.",
    icon: Globe,
  },
  {
    title: "Advanced analytics",
    description: "Track registrations, engagement, and ROI across teams and regions.",
    icon: ChartLine,
  },
  {
    title: "Team collaboration",
    description: "Manage speakers, moderators, and co-hosts in one workspace.",
    icon: Users,
  },
];

const benefits = [
  "Unlimited webinars, workshops, and internal trainings",
  "Custom branding, landing pages, and domains",
  "Dedicated success manager and onboarding",
  "Priority support with SLAs",
];

const securityPoints = [
  "Single sign-on and role based access control",
  "Private events with invite-only registration",
  "Data encryption in transit and at rest",
  "Audit logs and admin reporting",
];

export default function ForOrganizationsPage() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Enterprise Training Platform for Teams"
        description="Launch company-wide training, partner enablement, and community events. Trusted by teams in San Francisco and across the US."
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "For Organizations", path: "/for-organizations" },
          ]),
        ]}
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-12 md:py-16">
          <Badge variant="outline" className="mb-4">
            For organizations
          </Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Powering learning programs for modern teams
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Launch company-wide training, partner enablement, and community events with a
            platform built for scale.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Button className="bg-gradient-primary">Contact sales</Button>
            <Link to="/pricing">
              <Button variant="outline">View pricing</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="card-elevated p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-12">
        <div className="card-elevated p-8 md:p-10">
          <h2 className="text-2xl font-semibold mb-3">
            Why organizations in San Francisco choose ScholarX
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            We help Bay Area teams run onboarding, enablement, and customer education with
            hybrid-ready delivery and dedicated support.
          </p>
          <div className="grid gap-4 md:grid-cols-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              Hybrid events for SF, Oakland, and San Jose offices
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              Regional time-zone scheduling with global reach
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              Concierge onboarding for enterprise teams
            </div>
          </div>
        </div>
      </section>

      <section className="container pb-12">
        <div className="card-elevated p-8 md:p-10 grid gap-8 md:grid-cols-[1.2fr_1fr] items-center">
          <div>
            <div className="flex items-center gap-2 mb-4 text-primary">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-sm font-medium">Security and compliance</span>
            </div>
            <h2 className="text-2xl font-semibold mb-4">
              Built with enterprise security in mind
            </h2>
            <ul className="space-y-3 text-muted-foreground">
              {securityPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border bg-muted/50 p-8 text-center">
            <p className="text-lg font-semibold mb-2">SLA-backed reliability</p>
            <p className="text-sm text-muted-foreground mb-6">
              99.9 percent uptime for live sessions and recordings.
            </p>
            <Button variant="outline" className="w-full">View security overview</Button>
          </div>
        </div>
      </section>

      <section className="container pb-16">
        <div className="card-elevated p-8 md:p-10 grid gap-8 md:grid-cols-[1.2fr_1fr] items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Why teams choose ScholarX</h2>
            <ul className="space-y-3 text-muted-foreground">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border bg-gradient-to-br from-primary/10 to-accent/10 p-8 text-center">
            <p className="text-lg font-semibold mb-2">Ready to scale your learning?</p>
            <p className="text-sm text-muted-foreground mb-6">
              Talk with our team to build a custom plan for your organization.
            </p>
            <Button className="bg-gradient-primary w-full">Request a demo</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
