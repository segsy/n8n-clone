
import { Card,CardContent} from "@/components/ui/card";

export function Features() {
  return (
      <section id="product" className="mx-auto max-w-6xl px-6 pb-32">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Secure",
              text: "SSO, RBAC, encrypted secrets, audit logs, and enterprise‑grade access control."
            },
            {
              title: "Reliable",
              text: "Event‑driven execution with retries, observability, and workflow versioning."
            },
            {
              title: "Collaborative",
              text: "Multi‑user workflows, shared templates, and isolated environments."
            }
          ].map((f) => (
            <Card key={f.title} className="bg-white/5 border-white/10">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-white/70">{f.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
  );
}