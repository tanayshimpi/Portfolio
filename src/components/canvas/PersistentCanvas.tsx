"use client";

import dynamic from "next/dynamic";

const WebGLCanvas = dynamic(
  () =>
    import("@/components/canvas/WebGLCanvas").then((mod) => mod.WebGLCanvas),
  { ssr: false }
);

export function PersistentCanvas() {
  return <WebGLCanvas />;
}
