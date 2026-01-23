import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Seo } from "@/components/Seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LifeBuoy, Mail, MessageCircle, Search } from "lucide-react";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";

const supportTopics = [
  {
    title: "Getting started",
    description: "Learn how to create events, invite attendees, and go live.",
  },
  {
    title: "Payments and tickets",
    description: "Manage paid events, refunds, and attendee invoices.",
  },
  {
    title: "Technical setup",
    description: "Troubleshoot streaming, recordings, and integrations.",
  },
  {
    title: "Account and billing",
    description: "Update billing details, plans, and organization settings.",
  },
];

const faqs = [
  {
    question: "How do I register for an event?",
    answer:
      "Open any event page and select Register. You will receive a confirmation email with the event link.",
  },
  {
    question: "Where can I access recordings?",
    answer:
      "Recordings are available in the event page after the session ends and are emailed to registered attendees.",
  },
  {
    question: "Can I transfer my ticket?",
    answer:
      "Yes, you can transfer tickets from your dashboard up to 24 hours before the event starts.",
  },
  {
    question: "How do I contact a host?",
    answer:
      "Visit the host profile and use the contact links or social profiles listed there.",
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Help Center and Support"
        description="Find answers about events, tickets, and hosting. Get support from the ScholarX team serving San Francisco and global learners."
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Help Center", path: "/help" },
          ]),
          buildFaqSchema(faqs),
        ]}
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-12 md:py-16">
          <Badge variant="outline" className="mb-4">
            Help center
          </Badge>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
            How can we help?
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mb-6">
            Search common questions or reach out to our support team for personal help.
          </p>
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input className="pl-12 h-12" placeholder="Search articles, guides, or FAQs" />
          </div>
        </div>
      </section>

      <section className="container py-12 space-y-10">
        <div className="grid gap-6 md:grid-cols-2">
          {supportTopics.map((topic) => (
            <div key={topic.title} className="card-elevated p-6">
              <h3 className="text-lg font-semibold mb-2">{topic.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{topic.description}</p>
              <Button variant="ghost" className="px-0">
                Learn more
              </Button>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="card-elevated p-6">
            <h2 className="text-xl font-semibold mb-4">Frequently asked questions</h2>
            <Accordion type="single" collapsible>
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="space-y-6">
            <div className="card-elevated p-6">
              <div className="flex items-center gap-3 mb-3">
                <LifeBuoy className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Contact support</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Our team supports organizers across San Francisco and remote offices, with 24/7
                coverage for urgent issues and business hours for general inquiries.
              </p>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  support@scholarx.com
                </span>
                <span className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Live chat available
                </span>
              </div>
            </div>

            <div className="card-elevated p-6">
              <h3 className="text-lg font-semibold mb-3">Submit a request</h3>
              <form className="space-y-3">
                <Input placeholder="Your email" type="email" />
                <Textarea placeholder="Describe your issue or request" rows={4} />
                <Button className="w-full">Send request</Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
