interface HeaderProps {
  onOpenMobileForm: () => void;
}

export function Header({ onOpenMobileForm }: HeaderProps) {
  return (
    <header className="shrink-0 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            GetMyServ <span className="text-blue-600">Quotes</span>
          </h1>
          <p className="text-xs text-slate-500 sm:text-sm">
            Request a quote for home &amp; local services across the UAE
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenMobileForm}
          className="shrink-0 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 lg:hidden"
        >
          + Post Request
        </button>
      </div>
    </header>
  );
}

