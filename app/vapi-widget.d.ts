declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements {
        "vapi-widget": React.DetailedHTMLProps<
          React.HTMLAttributes<HTMLElement>,
          HTMLElement
        > & {
          "public-key"?: string;
          "assistant-id"?: string;
          mode?: string;
          theme?: string;
          position?: string;
          size?: string;
          radius?: string;
          "base-color"?: string;
          "accent-color"?: string;
          "button-base-color"?: string;
          "button-accent-color"?: string;
          "main-label"?: string;
          "start-button-text"?: string;
          "end-button-text"?: string;
          "empty-voice-message"?: string;
          "show-transcript"?: string;
        };
      }
    }
  }
}

export {};
