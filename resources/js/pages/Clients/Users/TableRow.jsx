import TableRowActions from "@/components/TableRowActions";
import { getInitials } from "@/utils/user";
import { Link } from "@inertiajs/react";
import { Avatar, Badge, Group, Table, Text } from "@mantine/core";

export default function TableRow({ item }) {
  return (
    <Table.Tr key={item.id}>
      <Table.Td>
        <Group gap="sm" wrap="nowrap">
          <Avatar src={item.avatar} size={36} radius={36} color="blue" alt={item.name}>
            {getInitials(item.name)}
          </Avatar>
          <div style={{ minWidth: 0 }}>
            <Text fz="sm" fw={600} truncate>
              {item.name}
            </Text>
            {item.job_title && (
              <Text fz="xs" c="dimmed" truncate>
                {item.job_title}
              </Text>
            )}
          </div>
        </Group>
      </Table.Td>
      <Table.Td>
        <Text fz="sm" c="dimmed" truncate maw={280}>
          {item.email}
        </Text>
      </Table.Td>
      <Table.Td>
        <Group gap={6} wrap="wrap">
          {item.companies.map((company) => (
            <Link
              href={route("clients.companies.edit", company.id)}
              key={company.id}
              style={{ textDecoration: "none" }}
            >
              <Badge
                variant="light"
                tt="unset"
                styles={{
                  root: {
                    backgroundColor: "var(--wl-stone-100)",
                    border: "1px solid var(--wl-border)",
                    color: "var(--wl-ink-900)",
                    fontWeight: 500,
                  },
                }}
              >
                {company.name}
              </Badge>
            </Link>
          ))}
        </Group>
      </Table.Td>
      {(can("edit client user") || can("archive client user") || can("restore client user")) && (
        <Table.Td w={100}>
          <TableRowActions
            item={item}
            editRoute="clients.users.edit"
            editPermission="edit client user"
            archivePermission="archive client user"
            restorePermission="restore client user"
            archive={{
              route: "clients.users.destroy",
              title: "Archive client",
              content: `Are you sure you want to archive this client? This action will prevent
                the client from logging in, while all other aspects related to the
                client's actions will remain unaffected.`,
              confirmLabel: "Archive",
            }}
            restore={{
              route: "clients.users.restore",
              title: "Restore client",
              content: `Are you sure you want to restore this client? This action will allow the client to login.`,
              confirmLabel: "Restore",
            }}
          />
        </Table.Td>
      )}
    </Table.Tr>
  );
}
