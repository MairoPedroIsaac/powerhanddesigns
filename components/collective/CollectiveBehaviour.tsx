"use client";

import { useEffect } from "react";
import { initCollective } from "@/lib/collective";

let started = false;

/** Starts the page's motion and interactions once React has finished with the markup. */
export default function CollectiveBehaviour() {
  useEffect(() => {
    if (started) return;
    started = true;
    initCollective();
  }, []);
  return null;
}
