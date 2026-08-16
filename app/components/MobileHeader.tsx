export default function MobileHeader() {
  return (
    <header className="md:hidden w-full sticky top-0 bg-background z-40 border-b border-ink">
      <div className="flex justify-between items-center px-margin-mobile py-4 w-full">
        <button className="text-ink hover:opacity-80" aria-label="Menyu">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 className="font-display text-display-lg-mobile text-ink tracking-tighter">
          Sheriyat
        </h1>
        <button className="text-ink hover:opacity-80" aria-label="Bildirishnomalar">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </div>
    </header>
  );
}
