import { XIcon } from "lucide-react";
import Image from "next/image";
import { MxbaiLogoIcon } from "@/components/icons/mxbai-logo-icon";
import { VercelLogoIcon } from "@/components/icons/vercel-logo-icon";

export function LandingHero() {
  return (
    <div className="flex flex-col items-center justify-center px-4 pt-[5svh]">
      {/* Logo section */}
      <div className="mb-10 flex items-center gap-6">
        {/* Mixedbread Logo */}
        <MxbaiLogoIcon className="size-14" />

        <XIcon className="size-6 text-muted-foreground" />

        {/* Vercel Logo */}
        <VercelLogoIcon className="size-10 fill-foreground" />
      </div>

      {/* Main heading */}
      <h1 className="mb-6 text-center font-medium text-5xl tracking-tight">
        Next.js AI Documentation Chat
      </h1>

      {/* Subtitle */}
      <p className="max-w-3xl text-center text-muted-foreground text-xl leading-relaxed">
        A starter template for building AI documentation chatbot using AI SDK
        and Mixedbread Search.
      </p>

      <div className="mt-10 overflow-hidden rounded-lg border shadow-xl">
        <Image src="/og.png" alt="Landing Hero" width={1000} height={1000} />
      </div>
    </div>
  );
}
