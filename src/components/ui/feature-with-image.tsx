function Feature() {
  return (
    <div className="w-full py-0">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col-reverse lg:flex-row gap-10 lg:items-center">
          <div className="bg-muted rounded-md w-full aspect-video h-full flex-1 overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              src="/hero-video.webm"
              className="w-full h-full object-cover rounded-md"
            />
          </div>
          <div className="flex gap-4 pl-0 lg:pl-10 flex-col flex-1">
            <div className="flex gap-2 flex-col">
              <h2 className="text-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-left">
                Modern Wellness, Personalized for You
              </h2>
              <p className="text-xs sm:text-base text-white/80 leading-relaxed font-bold max-w-xl text-left">
                At Red Monk Wellness, we combine medical expertise with personalized care to support your wellness, recovery, beauty, and performance goals. Every treatment is thoughtfully designed around your unique needs and delivered by qualified healthcare professionals in a safe and comfortable environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Feature };
