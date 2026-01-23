import { Badge } from "@/components/ui/badge";
import { Seo } from "@/components/Seo";
import { buildBreadcrumbSchema } from "@/lib/seo";

const sections = [
  {
    title: "1. Information we collect",
    content: [
      "Account details such as name, email, and profile information.",
      "Event activity including registrations, attendance, and feedback.",
      "Technical data such as device type, browser, and IP address.",
    ],
  },
  {
    title: "2. How we use information",
    content: [
      "To deliver events, process payments, and provide support.",
      "To personalize recommendations and improve platform performance.",
      "To send updates, reminders, and marketing communications when permitted.",
    ],
  },
  {
    title: "3. Data sharing",
    content: [
      "We share data with hosts only as needed to deliver events.",
      "We do not sell personal data to third parties.",
      "Service providers may access data to deliver core features.",
    ],
  },
  {
    title: "4. Your choices",
    content: [
      "Update your communication preferences at any time in settings.",
      "Request deletion of your account and data by contacting support.",
    ],
  },
  {
    title: "5. Security",
    content: [
      "We use encryption, access controls, and monitoring to protect data.",
      "No system is 100 percent secure, but we continuously improve safeguards.",
    ],
  },
];

export default function PoliciesPrivacyPage() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Privacy Policy"
        description="Understand how ScholarX collects, uses, and protects your data."
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/policies/privacy" },
          ]),
        ]}
      />
      <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 border-b">
        <div className="container py-12">
          <Badge variant="outline" className="mb-4">
            Legal
          </Badge>
          <h1 className="font-display text-3xl font-bold mb-2">Privacy Policy</h1>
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
