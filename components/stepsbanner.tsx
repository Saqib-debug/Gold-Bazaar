"use client";

import { ClipboardList, ImageUpIcon, Tag } from "lucide-react";

export default function StepsBanner() {
  const steps = [
    { icon: ClipboardList, text: "Enter Your Gold Information" },
    { icon: ImageUpIcon, text: "Upload Photos" },
    { icon: Tag, text: "Enter Your Selling Price" },
  ];

  return (
    <section className="w-full bg-[hsl(38,34%,95%)]  border-b border-[#C2B99F] mb-10">
      <div className="max-w-[900px] mx-auto p-4 md:p-10 flex flex-col gap-10 text-center">
        <div>
          <h2 className="text-2xl font-semibold text-[hsl(222,14%,30%)]">
            Sell your Gold With 3 Easy & Simple Steps!
          </h2>
          <p className="text-sm text-[#424857cc]">
            It's free and takes less than a minute
          </p>
        </div>

        <div className="flex flex-wrap sm:justify-evenly gap-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="p-3 rounded-full bg-[hsl(36,18%,79%)]">
                  <Icon size={24} />
                </div>
                <p className="text-gray-800">{step.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
