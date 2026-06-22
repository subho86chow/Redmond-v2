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
                This is the start of something new
              </h2>
              <p className="text-xs sm:text-base text-white/80 leading-relaxed font-bold max-w-xl text-left">
                Managing a small business today is already tough. Avoid further
                complications by ditching outdated, tedious trade methods. Our
                goal is to streamline SMB trade, making it easier and faster than
                ever.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Feature };
