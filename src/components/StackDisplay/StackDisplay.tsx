import type { ReactNode } from "react";
import { Table } from "@mantine/core";
import StackRow from "./StackRow.tsx";
import ReactLogo from "../../assets/logos/react.svg?react";
import TailwindCSSLogo from "../../assets/logos/tailwindcss.svg?react";
import MantineLogo from "../../assets/logos/mantine.svg?react";
import ViteLogo from "../../assets/logos/vite.svg?react";
import ReactRouterLogo from "../../assets/logos/reactrouter.svg?react";
import VercelLogo from "../../assets/logos/vercel.svg?react";
import NpmLogo from "../../assets/logos/npm.svg?react";
import GitHubLogo from "../../assets/logos/github.svg?react";
import VitestLogo from "../../assets/logos/vitest.svg?react";

export default function StackDisplay(): ReactNode {
  const HEIGHT: number = 30;

  return (
    <div className={"mx-auto w-11/12 md:w-10/12 overflow-x-auto"}>
      <Table striped highlightOnHover withTableBorder withRowBorders={false}>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Logo</Table.Th>
            <Table.Th>Nom</Table.Th>
            <Table.Th>Version</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          <StackRow
            name={"React"}
            version={"19.3.1"}
            icon={<ReactLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"TailwindCSS"}
            version={"4.3.5"}
            icon={<TailwindCSSLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"Mantine"}
            version={"9.8.2"}
            icon={<MantineLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"Vite"}
            version={"8.3.6"}
            icon={<ViteLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"React Router"}
            version={"8.5.2"}
            icon={<ReactRouterLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"react-pdf/renderer"}
            version={"4.9.0"}
            icon={<NpmLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"react-archer"}
            version={"5.1.0"}
            icon={<NpmLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"Husky"}
            version={"9.1.7"}
            icon={<NpmLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"Commitlint"}
            version={"21.3.0"}
            icon={<NpmLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"Vitest"}
            version={"5.1.2"}
            icon={<VitestLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"Vercel"}
            version={"/"}
            icon={<VercelLogo width={HEIGHT} height={HEIGHT} />}
          />
          <StackRow
            name={"GitHub Actions"}
            version={"/"}
            icon={<GitHubLogo width={HEIGHT} height={HEIGHT} />}
          />
        </Table.Tbody>
      </Table>
    </div>
  );
}
