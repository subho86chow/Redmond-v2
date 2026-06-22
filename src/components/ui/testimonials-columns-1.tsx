"use client";
import React from "react";
import { motion } from "motion/react";
import GlassCard from "@/components/GlassCard";

export interface TestimonialItem {
  text: string;
  image: string;
  name: string;
  role: string;
}

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <GlassCard
                  key={`${index}-${i}`}
                  intensity="medium"
                  glowColor="neutral"
                  interactive={false}
                  className="p-6 sm:p-8 max-w-xs w-full border border-white/20 bg-white/20 backdrop-blur-2xl "
                >
                  <div className="text-xs sm:text-sm text-white/80 leading-relaxed font-light italic">
                    "{text}"
                  </div>
                  <div className="flex items-center gap-3 mt-5">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                      <div className="text-sm font-medium text-white tracking-tight leading-5">
                        {name}
                      </div>
                      <div className="text-xs text-white/60 leading-5 tracking-tight">
                        {role}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
