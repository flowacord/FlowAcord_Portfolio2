import React from "react";

/**
 * Google Play listing URLs, e.g. "https://play.google.com/store/apps/details?id=com.example.app".
 * A button only appears once its URL is filled in, so the site never links to a missing listing.
 */
export const PLAY_STORE_LINKS: Record<"flowbiz" | "flowhrms", string> = {
  flowbiz: "https://play.google.com/store/apps/details?id=com.flowbiz.app",
  flowhrms: "https://play.google.com/store/apps/details?id=com.flowhrms.app",
};

type GooglePlayButtonProps = {
  /** Product name for screen readers, e.g. "FlowBiz". */
  product: string;
  href: string;
};

/** "Get it on Google Play" button with the official Google Play logo. Renders nothing when `href` is empty. */
export default function GooglePlayButton({ product, href }: GooglePlayButtonProps) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="play-store-btn"
      aria-label={`Get ${product} on Google Play (opens in a new tab)`}
    >
      {/* Official Google Play logo, as served on play.google.com. Keep its shape and colors unchanged. */}
      <svg className="play-store-icon" width="20" height="22" viewBox="3.5 1 35 38" aria-hidden="true" focusable="false">
        <path
          d="M19.7,19.2L4.3,35.3c0,0,0,0,0,0c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l0,0l17.4-9.9L19.7,19.2z"
          fill="#EA4335"
        />
        <path
          d="M35.3,16.4L35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z"
          fill="#FBBC04"
        />
        <path
          d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z"
          fill="#4285F4"
        />
        <path
          d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3c0,0,0,0,0,0L19.8,20z"
          fill="#34A853"
        />
      </svg>
      <span className="play-store-text">
        <span className="play-store-kicker">Get it on</span>
        <span className="play-store-name">Google Play</span>
      </span>
    </a>
  );
}
