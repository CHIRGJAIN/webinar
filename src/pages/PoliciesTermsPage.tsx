import { Badge } from "@/components/ui/badge";
import { Seo } from "@/components/Seo";
import { buildBreadcrumbSchema } from "@/lib/seo";

const sections = [
  {
    title: "1. Acceptance of terms",
    content: [
      "By accessing ScholarX, you agree to these terms and all applicable policies.",
      "If you do not agree, please discontinue use of the platform.",
    ],
  },
  {
    title: "2. Account responsibilities",
    content: [
      "You are responsible for maintaining the confidentiality of your account credentials.",
      "You agree to provide accurate information and keep your profile up to date.",
    ],
  },
  {
    title: "3. Event participation",
    content: [
      "Registrations are personal and may not be resold without host approval.",
      "Hosts may remove attendees who violate community guidelines.",
    ],
  },
  {
    title: "4. Payments and refunds",
    content: [
      "Paid events are processed through secure payment providers.",
      "Refund policies are set by individual hosts and are displayed on each event page.",
    ],
  },
  {
    title: "5. Content ownership",
    content: [
      "Hosts retain ownership of their original content.",
      "You grant ScholarX the rights required to distribute event content on the platform.",
    ],
  },
];

export default function PoliciesTermsPage() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Terms of Service"
        description="Review ScholarX terms of service for hosting and attending live events."
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/policies/terms" },
          ]),
        ]}
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-12">
          <Badge variant="outline" className="mb-4">
            Legal
          </Badge>
          <h1 className="font-display text-3xl font-bold mb-2">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: January 2025</p>
        </div>
      </section>

      <section className="container py-12 space-y-8">
        {sections.map((section) => (
          <div key={section.title} className="card-elevated p-6">
            <h2 className="text-lg font-semibold mb-3">{section.title}</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {section.content.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
