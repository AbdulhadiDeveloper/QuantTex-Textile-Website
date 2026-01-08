import Link from "next/link";
import { FileQuestion, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="bg-slate-50 min-h-screen pt-40 pb-20 flex flex-col items-center justify-center text-center">
      <Container>
        <div className="flex flex-col items-center">
          <div className="h-24 w-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-6">
             <FileQuestion size={48} />
          </div>
          <h1 className="text-6xl font-bold text-slate-900 mb-2">404</h1>
          <h2 className="text-2xl font-bold text-slate-700 mb-4">Page Not Found</h2>
          <p className="text-slate-500 max-w-md mb-8">
            The machine component you are looking for has been moved or does not exist in our catalogue.
          </p>
          <div className="flex gap-4">
             <Link href="/">
               <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                 Return Home
               </Button>
             </Link>
             <Link href="/products">
               <Button variant="outline" className="text-slate-700 border-slate-300">
                 Browse Catalogue
               </Button>
             </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}