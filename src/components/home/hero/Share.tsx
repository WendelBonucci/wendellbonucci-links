"use client";
import { useState } from "react";
import { FiCheck, FiShare } from "react-icons/fi";
export default function Share() {
  const [message, setMessage] = useState("");
  async function share() {
    setMessage("");
    const url = new URL("/", window.location.href).href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Wendell Bonucci", url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copiado");
      window.setTimeout(() => setMessage(""), 2200);
    } catch {
      window.prompt("Copie o link do perfil", url);
    }
  }
  return (
    <div className="share">
      <button
        type="button"
        aria-label="Compartilhar perfil"
        title="Compartilhar perfil"
        onClick={share}
      >
        {message ? <FiCheck /> : <FiShare />}
      </button>
      <output>{message}</output>
    </div>
  );
}
