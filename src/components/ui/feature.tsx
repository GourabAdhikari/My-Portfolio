import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function Feature() {
  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="grid border border-white/10 rounded-lg container p-8 grid-cols-1 gap-8 items-center lg:grid-cols-2 bg-black/20 backdrop-blur-sm">
          <div className="flex gap-10 flex-col">
            <div className="flex gap-4 flex-col">
              <div>
                <Badge
                  variant="outline"
                  className="border-white/20 text-white/80"
                >
                  About Me?
                </Badge>
              </div>
              <div className="flex gap-2 flex-col">
                <h2 className="text-3xl lg:text-5xl tracking-tighter max-w-xl text-left font-regular text-white">
                  Hey! I’m Gourab
                </h2>
                <p className="text-lg leading-relaxed tracking-tight text-white/60 max-w-xl text-left">
                  like every Indian student, I was given two options: Doctor or
                  Engineer. I chose Engineer. Now, I code, cry, and caffeinate.
                </p>
              </div>
            </div>
            <div className="grid lg:pl-6 grid-cols-1 sm:grid-cols-3 items-start lg:grid-cols-1 gap-6">
              <div className="flex flex-row gap-6 items-start">
                <Check className="w-4 h-4 mt-2 text-white" />
                <div className="flex flex-col gap-1">
                  <p className="text-white">My Two Tabs of Life</p>
                  <p className="text-white/60 text-sm">
                    I switch between VS Code tabs and anime episodes with equal
                    dedication.
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 items-start">
                <Check className="w-4 h-4 mt-2 text-primary" />
                <div className="flex flex-col gap-1">
                  <p className="text-white">Hala Madrid, Every Day</p>
                  <p className="text-white/60 text-sm">
                    And of course I&apos;m a hardcore Real Madrid fan
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-6 items-start">
                <Check className="w-4 h-4 mt-2 text-primary" />
                <div className="flex flex-col gap-1">
                  <p className="text-white">Beyond The Code</p>
                  <p className="text-white/60 text-sm">
                    Blending playlists {">"} Blending into the crowd. Wanna try?
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white/5 rounded-md aspect-square border border-white/10 backdrop-blur-sm"></div>
        </div>
      </div>
    </div>
  );
}

export { Feature };
