import * as Avatar from "@radix-ui/react-avatar";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@radix-ui/react-icons";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-4 bg-surface shadow-md border-b border-gray-800">
        <h1 className="text-2xl font-bold text-accent tracking-tight">⚡ My Portfolio</h1>
        <div className="flex items-center gap-6">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
            <GitHubLogoIcon className="w-6 h-6 text-gray-400 hover:text-accent transition" />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">
                <LinkedInLogoIcon className="w-6 h-6 text-gray-400 hover:text-accent transition" />
            </a>
            <Avatar.Root className="w-8 h-8 rounded-full overflow-hidden border-2 border-accent">
            <Avatar.Image src="/me.png" alt="My Avatar" />
            <Avatar.Fallback className="bg-accent flex items-center justify-center text-sm text-white">
                ME
            </Avatar.Fallback>
            </Avatar.Root>
        </div>
    </header>

  );
}
