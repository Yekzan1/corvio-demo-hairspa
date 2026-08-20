export default function DisclaimerBanner() {
  return (
    <div
      style={{
        backgroundColor: "#14201C",
        color: "#FAFCFB",
        height: "36px",
        zIndex: 60,
      }}
      className="fixed left-0 right-0 top-0 flex items-center justify-center border-b border-[rgba(184,212,204,0.18)] px-4"
    >
      <p className="text-center text-xs font-medium tracking-wide">
        <span className="hidden sm:inline">
          Démo réalisée par Corvio — Ceci n&apos;est pas le site officiel de Hair
          Spa
        </span>
        <span className="sm:hidden">Démo Corvio — non officielle</span>
      </p>
    </div>
  );
}
