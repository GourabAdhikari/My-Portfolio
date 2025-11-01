"use client";

import { AnimatedText } from "@/components/ui/animated-text";

function DefaultDemo() {
  return <AnimatedText text="Skills" />;
}

function CustomStyleDemo() {
  return (
    <AnimatedText
      text="Skills"
      textClassName="text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-500 via-white-500 to-pink-500"
      underlineGradient="from-gray-600 via-white-600 to-pink-600"
      underlineHeight="h-2"
      underlineOffset="-bottom-4"
      className="max-w-4xl mx-auto"
    />
  );
}

function HeadingDemo() {
  return (
    <AnimatedText
      text="As H2 Element"
      as="h2"
      textClassName="text-2xl"
      underlineClassName="rounded-full"
    />
  );
}

function SlowAnimationDemo() {
  return <AnimatedText text="Slower Animation" duration={0.4} delay={5} />;
}

export { DefaultDemo, CustomStyleDemo, HeadingDemo, SlowAnimationDemo };
