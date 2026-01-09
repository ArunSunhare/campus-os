
const HeroSection = () => {
  return (
    <section className="relative">
      <div className="h-2 bg-primary w-full" />
      <img src="/akc.logo.png" alt="logo" width={50} height={50} />
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-secondary mb-4">
            Campus OS
          </h1>
          <p className="text-lg md:text-xl text-foreground max-w-3xl mx-auto">
            The only <span className="highlight-text">ERP</span> you'll ever need to run your{" "}
            <span className="font-semibold text-secondary">School · College · University</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
