"use client";

import { useEffect } from "react";

import { siteConfig } from "@/config/site";

export default function ResumePage() {
  const resumeUrl = siteConfig.links.resume;

  useEffect(() => {
    window.location.replace(resumeUrl);
  }, [resumeUrl]);

  return (
    <div className="flex flex-col gap-4 max-w-xl">
      <h1 className="text-3xl font-semibold">Resume</h1>
      <p className="text-base text-default-600">
        The resume is now available on a separate site.
      </p>
      <a className="underline text-default-900" href={resumeUrl}>
        Open the resume
      </a>
    </div>
  );
}
