/// <reference types="vite/client" />

declare global {
  interface Window {
    likely?: {
      initiate: () => void;
    };
  }
}

export {};
