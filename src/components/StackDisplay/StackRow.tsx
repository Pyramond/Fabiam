import { Table } from "@mantine/core";
import type { ReactNode } from "react";

export default function StackRow({
  name,
  version,
  icon,
}: {
  name: string;
  version: string;
  icon: ReactNode;
}): ReactNode {
  return (
    <Table.Tr>
      <Table.Td> {icon} </Table.Td>
      <Table.Td> {name} </Table.Td>
      <Table.Td> {version} </Table.Td>
    </Table.Tr>
  );
}
