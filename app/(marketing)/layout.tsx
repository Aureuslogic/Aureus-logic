import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navigation />
      <main>{children}</main>
      <Footer />

      <vapi-widget
        public-key="6e2fdc9a-d3aa-4ffa-93d2-354175b9e9c2"
        assistant-id="b97f25cc-f9bc-4f0f-a4e6-550c5b125d5d"
        mode="voice"
        main-label="Talk to Aureus Agent"
        theme="dark"
        base-color="#0d1626"
        accent-color="#c9a227"
        button-base-color="#c9a227"
        button-accent-color="#070d1a"
        empty-voice-message="Click to start a voice conversation"
      />
    </>
  );
}
