"use client";

export default function HeroSection() {
  return (
    <section
      className="
        mx-[-1rem] lg:mx-[-2rem]
        w-[calc(100%+2rem)] lg:w-[calc(100%+4rem)]
        py-8 px-4
        min-h-[24rem]
        bg-[url('/banner.jpg')]
        bg-no-repeat bg-cover bg-center
        mb-10
        overflow-hidden
        flex justify-center items-center flex-col gap-8
        relative
      "
    >
      <div className="text-center relative">
        <h1 className="text-2xl sm:text-4xl font-medium mb-4">
          Find Gold in Pakistan
        </h1>
        <p className="text-sm mb-5">
          With thousands of gold, we have just the right one for you
        </p>
      </div>
    </section>
  );
}