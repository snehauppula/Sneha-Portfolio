import { HoverIcon } from "@/components/icons/hover-icons";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CategoryNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#020202] px-4 text-white sm:px-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(168,85,247,0.06),transparent_50%)]" />
      <div className="relative z-10 max-w-md text-center">
        <h1 className="mb-2 text-2xl font-bold text-white">Category not found</h1>
        <p className="mb-8 text-sm text-white/55">
          This project category doesn&apos;t exist or has been moved.
        </p>
        <Button asChild variant="outline" className="rounded-xl border-white/10 bg-white/10">
          <Link href="/#projects">
            <HoverIcon name="arrowLeft" size={16} />
            Back to projects
          </Link>
        </Button>
      </div>
    </div>
  );
}
