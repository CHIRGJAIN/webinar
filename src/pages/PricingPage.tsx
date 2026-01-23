import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";

const pricingTiers = [
  {
    name: "Starter",
    price: "Free",
    description: "For creators hosting occasional community events.",
    features: [
      "Unlimited free events",
      "Basic analytics",
      "Community support",
      "Attendee email reminders",
    ],
    cta: "Get started",
  },
  {
    name: "Pro",
    price: "$39",
    description: "For growing teams running workshops and paid sessions.",
    features: [
      "Ticketed events and payments",
      "Automated attendee emails",
      "Custom landing pages",
      "Priority support",
    ],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations hosting high volume training.",
    features: [
      "Unlimited hosts and events",
      "Advanced analytics and exports",
      "SSO and access control",
      "Dedicated success manager",
    ],
    cta: "Contact sales",
  },
];

const faqs = [
  {
    question: "Do you charge per attendee?",
    answer: "No. You pay a flat monthly fee for each plan tier.",
  },
  {
    question: "Can I switch plans later?",
    answer: "Yes, you can upgrade or downgrade at any time from your billing settings.",
  },
  {
    question: "Are recordings included?",
    answer: "Yes. All plans include event recordings and on-demand access.",
  },
  {
    question: "Do you support team collaboration?",
    answer: "Pro and Enterprise plans include multiple organizers and shared workspaces.",
  },
];

const commonFeatures = [
  "Unlimited attendee registrations",
  "Automated calendar invites",
  "Session recordings and replays",
  "Email notifications and reminders",
  "Dedicated help center access",
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Pricing for Webinars and Virtual Events"
        description="Compare plans for hosting webinars, workshops, and conferences. Find the right pricing for teams in San Francisco and beyond."
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          buildFaqSchema(faqs),
        ]}
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-12 md:py-16 text-center">
          <Badge variant="outline" className="mb-4">
            Pricing
          </Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Plans built for every stage
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Start hosting for free, then unlock automation, branding, and analytics as you grow.
          </p>
        </div>
      </section>

      <section className="container py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.name}
              className={tier.highlight ? "border-primary shadow-glow" : ""}
            >
              <CardHeader>
                {tier.highlight && (
                  <Badge className="w-fit mb-3 bg-gradient-primary">Most popular</Badge>
                )}
                <CardTitle>{tier.name}</CardTitle>
                <p className="text-3xl font-semibold mt-2">{tier.price}</p>
                <p className="text-sm text-muted-foreground mt-2">{tier.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className={tier.highlight ? "w-full bg-gradient-primary" : "w-full"}
                  variant={tier.highlight ? "default" : "outline"}
                >
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="container pb-10">
        <div className="card-elevated p-8">
          <h2 className="text-2xl font-semibold mb-4">All plans include</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-sm text-muted-foreground">
            {commonFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container pb-10">
        <div className="card-elevated p-8 md:p-10">
          <h2 className="text-2xl font-semibold mb-3">Local pricing support</h2>
          <p className="text-sm text-muted-foreground">
            We help teams across the San Francisco Bay Area and remote regions choose the right
            plan for live training and community programming.
          </p>
        </div>
      </section>

      <section className="container pb-16">
        <div className="card-elevated p-8 md:p-10">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold mb-4">Frequently asked questions</h2>
            <Accordion type="single" collapsible>
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
