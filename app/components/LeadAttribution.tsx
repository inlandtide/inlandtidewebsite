"use client";

import { useEffect } from "react";
import { getLeadAttribution } from "../lib/browser-attribution";
import { rememberChatGPTClick } from "../lib/chatgpt-click";

export default function LeadAttribution({ chatGPTEnabled }: { chatGPTEnabled: boolean }) {
  useEffect(() => {
    getLeadAttribution();
    if (chatGPTEnabled) {
      try { rememberChatGPTClick(); } catch { /* Browser storage may be blocked. */ }
    }
  }, [chatGPTEnabled]);
  return null;
}
