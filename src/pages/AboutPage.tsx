import type { ReactNode } from "react";
import Header from "../components/Header/Header.tsx";
import Sources from "../components/Sources/Sources.tsx";
import Changelogs from "../components/Changelogs/Changelogs.tsx";

export default function AboutPage(): ReactNode {
  return (
    <>
      <Header />

      <Sources />
      <Changelogs />
    </>
  );
}
