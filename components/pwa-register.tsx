"use client";

import { useEffect } from "react";

/**
 * Mendaftarkan service worker setelah halaman siap.
 *
 * Hanya di produksi: di dev, service worker akan menyajikan modul yang sudah
 * basi sesudah tiap suntingan. Kegagalan pendaftaran tidak boleh merusak
 * halaman — mode offline ini tambahan, bukan syarat agar situs bisa dibaca.
 */
export function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    };

    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });

    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
