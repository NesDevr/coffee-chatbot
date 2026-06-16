import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="w-full border-b bg-white">
      <nav className="flex mx-auto w-full h-14 items-center justify-between px-6">
        <Link href="/" className="font-semibold text-gray-900">
          Coffee Chatbot
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-gray-500">
            Home
          </Link>

          <Link href="/chat" className="text-sm text-gray-500">
            Chat
          </Link>

          <Button asChild>
            <Link href="/chat">Start chat</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
