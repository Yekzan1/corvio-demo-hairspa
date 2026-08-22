const CORVIO = "https://corviofr.vercel.app";

export default function DisclaimerBanner() {
  return (
    <div
      style={{
        backgroundColor: "#F28C28",
        color: "#24150B",
        height: "36px",
        zIndex: 60,
      }}
      className="fixed left-0 right-0 top-0 flex items-center justify-center border-b border-black/10 px-4"
    >
      <p className="text-center font-body text-[10px] font-bold uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.18em]">
        <span className="hidden sm:inline">Démonstration conçue par Corvio — </span>
        <a
          href={CORVIO}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-1 underline-offset-2 transition-opacity hover:opacity-70"
        >
          Découvrir l’agence
        </a>
      </p>
    </div>
  );
}
