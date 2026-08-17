"use client";

import { useState } from "react";

import type { AIMentorContext } from "./AIMentorContext";
import AIMentorButton from "./AIMentorButton";
import AIMentorPanel from "./AIMentorPanel";

type Props = {
  context: AIMentorContext;
};

export default function AIMentor({
  context,
}: Props) {
  const [open, setOpen] =
    useState(false);

  return (
    <>
      {open && (
        <div
          className="
            fixed
            bottom-24
            right-6
            z-50
            h-[min(680px,calc(100vh-7rem))]
            w-[min(420px,calc(100vw-3rem))]
          "
        >
          <AIMentorPanel
            context={context}
            onClose={() => setOpen(false)}
          />
        </div>
      )}

      <AIMentorButton
        open={open}
        onClick={() =>
          setOpen((current) => !current)
        }
      />
    </>
  );
}