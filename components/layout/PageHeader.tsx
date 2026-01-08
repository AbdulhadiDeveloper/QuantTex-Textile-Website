import { Container } from "@/components/ui/Container";

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="pt-32 pb-16 bg-slate-50 border-b border-slate-200">
      <Container>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">{title}</h1>
        <p className="text-lg text-slate-600 max-w-2xl">{description}</p>
      </Container>
    </div>
  );
}