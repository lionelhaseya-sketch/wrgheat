export function FamilyFooter() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 px-6 border-t" data-testid="footer-family">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-muted-foreground" data-testid="text-footer-message">
          Made with love for our family © {currentYear}
        </p>
      </div>
    </footer>
  );
}
