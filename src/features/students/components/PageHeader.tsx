export function PageHeader() {
  return (
    <header className="min-w-0">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
        Diretório acadêmico
      </p>
      <h1 className="mt-1 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
        Gestão de estudantes
      </h1>
      <p className="mt-2 max-w-2xl text-base leading-6 text-muted-foreground">
        Acompanhe cadastros, matrículas e dados acadêmicos.
      </p>
    </header>
  );
}
