export async function shareGame(): Promise<"shared" | "copied" | "unavailable"> {
  const shareData = {
    title: "Aureus Logic™ | Decision Governance: The Game",
    text: "Five levels. Twenty five live trading decisions. Can you pass the War Room?",
    url: typeof window !== "undefined" ? window.location.href : "",
  };

  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share(shareData);
      return "shared";
    } catch {
      return "unavailable";
    }
  }

  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(shareData.url);
      return "copied";
    } catch {
      return "unavailable";
    }
  }

  return "unavailable";
}
