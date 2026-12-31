"use client";

import { useEffect } from "react";
import { initSite } from "@/lib/site";

let started = false;

/** Starts the page's motion and interactions once React has finished with the markup. */
export default function SiteBehaviour() {
  useEffect(() => {
    if (started) return;
    started = true;
    initSite();
  }, []);
  return null;
}
