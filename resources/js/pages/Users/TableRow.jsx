import RoleBadge from "@/components/RoleBadge";
import TableRowActions from "@/components/TableRowActions";
import { money } from "@/utils/currency";
import { getInitials } from "@/utils/user";
import { Avatar, Flex, Group, Table, Text } from "@mantine/core";

export default function TableRow({ item }) {
  return (
    <Table.Tr key={item.id}>
      <Table.Td>
        <Group gap="sm" wrap="nowrap">
          <Avatar
            src={item.avatar}
            size={36}
            radius={36}
            color="blue"
            alt={item.name}
          >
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
      <Table.Td maw={220}>
        <Flex gap={6} align="center" direction="row" wrap="wrap">
          {item.roles.map((role, index) => (
            <RoleBadge role={role} key={`role-${index}-${item.id}`} />
          ))}
        </Flex>
      </Table.Td>
      <Table.Td>
        <Text fz="sm" c="dimmed" truncate maw={260}>
          {item.email}
        </Text>
      </Table.Td>
      {can("view user rate") && (
        <Table.Td>
          <Text fz="sm" fw={500} className="wl-mono">
            {money(item.rate)} / hr
          </Text>
        </Table.Td>
      )}
      {(can("edit user") || can("archive user") || can("restore user")) && (
        <Table.Td w={100}>
          <TableRowActions
            item={item}
            editRoute="users.edit"
            editPermission="edit user"
            archivePermission="archive user"
            restorePermission="restore user"
            archive={{
              route: "users.destroy",
              title: "Archive user",
              content: `Are you sure you want to archive this user? This action will prevent
                the user from logging in, while all other aspects related to the
                user's actions will remain unaffected.`,
              confirmLabel: "Archive",
            }}
            restore={{
              route: "users.restore",
              title: "Restore user",
              content: `Are you sure you want to restore this user? This action will allow the user to login.`,
              confirmLabel: "Restore",
            }}
          />
        </Table.Td>
      )}
    </Table.Tr>
  );
}
