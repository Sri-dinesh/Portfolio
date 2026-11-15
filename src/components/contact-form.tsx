"use client";

/* eslint-disable @typescript-eslint/no-misused-promises */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import type { SocialLinkData } from "@/lib/data/site-config";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY!;

export function ContactForm({
  socialLinks = [],
  authorEmail,
  authorName,
  phone,
}: {
  socialLinks?: SocialLinkData[];
  authorEmail?: string;
  authorName?: string;
  phone?: string;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const formDataObj = new FormData(form);

    formDataObj.append("access_key", ACCESS_KEY || "YOUR_ACCESS_KEY_HERE");
    formDataObj.append("from_name", "Portfolio Contact");
    formDataObj.append("subject", `New Message from ${formData.name}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataObj,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const filteredLinks = socialLinks
    .filter((l) => {
      const p = (l.platform || "").toLowerCase();
      const label = (l.label || "").toLowerCase();
      const url = (l.url || "").toLowerCase();
      if (p === "email" || p === "phone") return false;
      if (url.startsWith("mailto:") || url.startsWith("tel:")) return false;
      if (label === "email" || label === "send email" || label === "phone") return false;
      return true;
    })
    .map((l) => ({ label: l.label.toUpperCase(), href: l.url }));

  return (
    <div className="w-full py-12 sm:py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-5xl sm:text-8xl font-black tracking-tighter text-white mb-10 sm:mb-16 select-none"
      >
        SAY HELLO<span className="text-emerald-500">.</span>
      </motion.h2>

      {mounted && (
        <form
          onSubmit={handleSubmit}
          className="relative flex flex-col sm:flex-row border-y border-r border-white/10 overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/10"
        >
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            style={{ display: "none" }}
          />

          <div className="flex-1 bg-transparent">
            <input
              type="text"
              name="name"
              placeholder="NAME"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full h-20 sm:h-24 bg-transparent px-6 text-sm font-medium text-white placeholder:text-white/20 focus:outline-none focus:bg-white/[0.02] transition-colors uppercase tracking-widest border-none outline-none rounded-none appearance-none ring-0 shadow-none"
            />
          </div>

          <div className="flex-1 bg-transparent">
            <input
              type="email"
              name="email"
              placeholder="EMAIL"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full h-20 sm:h-24 bg-transparent px-6 text-sm font-medium text-white placeholder:text-white/20 focus:outline-none focus:bg-white/[0.02] transition-colors uppercase tracking-widest border-none outline-none rounded-none appearance-none ring-0 shadow-none"
              suppressHydrationWarning
            />
          </div>

          <div className="flex-[2] bg-transparent">
            <input
              type="text"
              name="message"
              placeholder="MESSAGE"
              required
              value={formData.message}
              onChange={handleInputChange}
              className="w-full h-20 sm:h-24 bg-transparent px-6 text-sm font-medium text-white placeholder:text-white/20 focus:outline-none focus:bg-white/[0.02] transition-colors uppercase tracking-widest border-none outline-none rounded-none appearance-none ring-0 shadow-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full sm:w-auto sm:px-12 h-16 sm:h-24 bg-white text-black font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-emerald-500 transition-colors duration-500 disabled:opacity-50"
          >
            {status === "loading" ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>SEND</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <AnimatePresence>
            {status === "success" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-emerald-500 flex items-center justify-center gap-3 z-20"
              >
                <CheckCircle className="w-5 h-5 text-black" />
                <span className="text-black font-bold text-xs uppercase tracking-widest">
                  Transmission Successful
                </span>
              </motion.div>
            )}
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-red-500 flex items-center justify-center gap-3 z-20"
              >
                <AlertCircle className="w-5 h-5 text-white" />
                <span className="text-white font-bold text-xs uppercase tracking-widest">
                  Transmission Failed
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      )}

      <div className="mt-8 flex items-center gap-x-5 sm:gap-x-6 overflow-x-auto no-scrollbar whitespace-nowrap py-1">
        {filteredLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm font-semibold text-white/40 hover:text-emerald-400 tracking-[0.15em] transition-colors whitespace-nowrap shrink-0"
          >
            {link.label}
          </a>
        ))}

        {(authorEmail || phone || authorName) && filteredLinks.length > 0 && (
          <div className="w-px h-4 bg-white/10 shrink-0" />
        )}

        {authorEmail && (
          <a
            href={`mailto:${authorEmail}`}
            className="text-xs sm:text-sm font-semibold text-white/40 hover:text-white tracking-[0.15em] transition-colors uppercase whitespace-nowrap shrink-0"
          >
            {authorEmail}
          </a>
        )}

        {authorName && !authorEmail && (
          <span className="text-xs sm:text-sm font-semibold text-white/40 tracking-[0.15em] whitespace-nowrap shrink-0">
            {authorName.toUpperCase()}
          </span>
        )}

        {phone && (
          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="text-xs sm:text-sm font-semibold text-white/40 hover:text-white tracking-[0.15em] transition-colors whitespace-nowrap shrink-0"
          >
            {phone}
          </a>
        )}
      </div>
    </div>
  );
}
