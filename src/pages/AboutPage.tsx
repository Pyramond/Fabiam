import type { ReactNode } from "react";
import Header from "../components/Header/Header.tsx";
import { Title } from "@mantine/core";
import StackDisplay from "../components/StackDisplay/StackDisplay.tsx";

export default function AboutPage(): ReactNode {
  return (
    <>
      <Header />

      <Title order={2} ta={"center"} mt={"xl"} mb={"md"}>
        Stack technologique
      </Title>

      <StackDisplay />
    </>
  );
}
