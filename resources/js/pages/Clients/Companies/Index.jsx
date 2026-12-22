import ArchivedFilterButton from '@/components/ArchivedFilterButton';
import Pagination from '@/components/Pagination';
import SearchInput from '@/components/SearchInput';
import TableHead from '@/components/TableHead';
import TableRowEmpty from '@/components/TableRowEmpty';
import ContainerBox from '@/layouts/ContainerBox';
import Layout from '@/layouts/MainLayout';
import { redirectTo, reloadWithQuery } from '@/utils/route';
import { actionColumnVisibility, prepareColumns } from '@/utils/table';
import { usePage } from '@inertiajs/react';
import {
  Breadcrumbs,
  Button,
  Group,
  Stack,
  Table,
  Text,
  Title,
} from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import TableRow from './TableRow';

const ClientCompaniesIndex = () => {
  const { items } = usePage().props;

  const columns = prepareColumns([
    { label: 'Company', column: 'name' },
    { label: 'Email', column: 'email' },
    { label: 'Clients', sortable: false },
    {
      label: 'Actions',
      sortable: false,
      visible: actionColumnVisibility('client company'),
    },
  ]);

  const rows = items.data.length ? (
    items.data.map(item => (
      <TableRow
        item={item}
        key={item.id}
      />
    ))
  ) : (
    <TableRowEmpty colSpan={columns.length} />
  );

  const search = search => reloadWithQuery({ search });
  const sort = sort => reloadWithQuery(sort);

  return (
    <Stack gap={20}>
      <div>
        <Breadcrumbs
          fz={14}
          mb={12}
        >
          <div>Clients</div>
          <div>Companies</div>
        </Breadcrumbs>

        <Group
          justify='space-between'
          align='flex-end'
          wrap='wrap'
          gap='md'
          pr={{ base: 0, sm: 52 }}
        >
          <div>
            <Title
              order={1}
              fz={{ base: 24, sm: 28 }}
              fw={600}
            >
              Client companies
            </Title>
            <Text
              size='sm'
              c='dimmed'
              mt={4}
            >
              Manage client organizations, billing details, and linked contacts.
            </Text>
          </div>

          {can('create client company') && (
            <Button
              leftSection={<IconPlus size={15} stroke={1.8} />}
              radius='xl'
              h={40}
              px={18}
              onClick={() => redirectTo('clients.companies.create')}
            >
              Create
            </Button>
          )}
        </Group>
      </div>

      <ContainerBox p={20}>
        <Group
          justify='space-between'
          align='center'
          wrap='wrap'
          gap='sm'
          mb='md'
        >
          <Group gap='sm'>
            <SearchInput
              placeholder='Search companies'
              search={search}
            />
            <ArchivedFilterButton />
          </Group>
        </Group>

        <Table.ScrollContainer minWidth={720}>
          <Table
            verticalSpacing='md'
            horizontalSpacing='md'
            highlightOnHover
          >
            <TableHead
              columns={columns}
              sort={sort}
            />
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </Table.ScrollContainer>

        <Group
          justify='center'
          mt='lg'
        >
          <Pagination
            current={items.meta.current_page}
            pages={items.meta.last_page}
          />
        </Group>
      </ContainerBox>
    </Stack>
  );
};

ClientCompaniesIndex.layout = page => <Layout title='Clients'>{page}</Layout>;

export default ClientCompaniesIndex;
