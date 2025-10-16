export function FamilyHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-chart-1/10 to-chart-2/20" />
      <div className="relative z-10 text-center px-6 py-24">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 text-green-700 dark:text-green-500" data-testid="text-family-title">
          Our Family Dashboard
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-family-subtitle">
          Meet the amazing members of our family, their passions, and what makes them smile
        </p>
      </div>
    </section>
  );
}
