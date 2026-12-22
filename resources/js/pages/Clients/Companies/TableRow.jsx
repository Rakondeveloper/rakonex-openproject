import TableRowActions from '@/components/TableRowActions';
import { Link } from '@inertiajs/react';
import { Badge, Group, Table, Text } from '@mantine/core';

export default function TableRow({ item }) {
  return (
    <Table.Tr key={item.id}>
      <Table.Td>
        <Text
          fz='sm'
          fw={600}
        >
          {item.name}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text
          fz='sm'
          c='dimmed'
          truncate
          maw={280}
        >
          {item.email}
        </Text>
      </Table.Td>
      <Table.Td>
        <Group
          gap={6}
          wrap='wrap'
        >
          {item.clients.map(client => (
            <Link
              href={route('clients.users.edit', client.id)}
              key={client.id}
              style={{ textDecoration: 'none' }}
            >
              <Badge
                variant='light'
                tt='unset'
                styles={{
                  root: {
                    backgroundColor: 'var(--wl-lime-soft)',
                    border: '1px solid var(--wl-border)',
                    color: 'var(--wl-ink-900)',
                    fontWeight: 500,
                  },
                }}
              >
                {client.name}
              </Badge>
            </Link>
          ))}
        </Group>
      </Table.Td>
      {(can('edit client company') ||
        can('archive client company') ||
        can('restore client company')) && (
        <Table.Td w={100}>
          <TableRowActions
            item={item}
            editRoute='clients.companies.edit'
            editPermission='edit client company'
            archivePermission='archive client company'
            restorePermission='restore client company'
            archive={{
              route: 'clients.companies.destroy',
              title: 'Archive company',
              content: `Are you sure you want to archive this company?`,
              confirmLabel: 'Archive',
            }}
            restore={{
              route: 'clients.companies.restore',
              title: 'Restore company',
              content: `Are you sure you want to restore this company?`,
              confirmLabel: 'Restore',
            }}
          />
        </Table.Td>
      )}
    </Table.Tr>
  );
}
