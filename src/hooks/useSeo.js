import { useEffect } from "react";

const SITE_URL = "https://vaibhavportfolio.in";

// Create the tag if it doesn't exist yet, then set its content
const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonical = (href) => {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

/**
 * Per-route title, description, canonical and social tags.
 * Every route sets its own values, so there's nothing to reset on unmount.
 */
export default function useSeo({ title, description, path = "/" }) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;

    if (title) {
      document.title = title;
      upsertMeta("property", "og:title", title);
      upsertMeta("property", "twitter:title", title);
    }

    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("property", "twitter:description", description);
    }

    upsertMeta("property", "og:url", url);
    upsertMeta("property", "twitter:url", url);
    upsertCanonical(url);
  }, [title, description, path]);
}
