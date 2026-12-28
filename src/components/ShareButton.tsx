import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

const ShareButton = ({ title }: { title: string }) => {
  const [copied, setCopied] = useState(false);
  const canShare = typeof navigator !== "undefined" && "share" in navigator;

  const onClick = async () => {
    const url = window.location.href;
    if (canShare) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* closed by the user */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <>
      <button type="button" onClick={onClick} className="btn-outline no-print">
        {copied ? <Check className="h-4 w-4" aria-hidden /> : canShare ? <Share2 className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
        {copied ? "Link copied" : canShare ? "Share" : "Copy link"}
      </button>
      <span className="sr-only" role="status">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </>
  );
};

export default ShareButton;
