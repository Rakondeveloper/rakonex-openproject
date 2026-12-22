import ArchivedFilterButton from "@/components/ArchivedFilterButton";
import EmptyWithIcon from "@/components/EmptyWithIcon";
import Pagination from "@/components/Pagination";
import SearchInput from "@/components/SearchInput";
import TableHead from "@/components/TableHead";
import ContainerBox from "@/layouts/ContainerBox";
import Layout from "@/layouts/MainLayout";
import { redirectTo, reloadWithQuery } from "@/utils/route";
import { actionColumnVisibility, prepareColumns } from "@/utils/table";
import { usePage } from "@inertiajs/react";
import {
  Breadcrumbs,
  Button,
  Center,
  Group,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { IconFileDollar, IconPlus } from "@tabler/icons-react";
import TableRow from "./TableRow";

const InvoicesIndex = () => {
  const { items } = usePage().props;

  const columns = prepareColumns([
    { label: "Number", column: "number" },
    { label: "Status", column: "status" },
    { label: "Company", column: "name" },
    { label: "Note", column: "note" },
    { label: "Total", column: "amount" },
    { label: "Total with tax", column: "amount_with_tax" },
    { label: "Payment due", column: "due_date" },
    { label: "Created", column: "created_at" },
    {
      label: "Actions",
      sortable: false,
      visible: actionColumnVisibility("invoice"),
    },
  ]);

  const search = (search) => reloadWithQuery({ search });
  const sort = (sort) => reloadWithQuery(sort);

  const hasItems = items.data.length > 0;

  return (
    <Stack gap={20}>
      <div>
        <Breadcrumbs fz={14} mb={12}>
          <div>Billing</div>
          <div>Invoices</div>
        </Breadcrumbs>

        <Group
          justify="space-between"
          align="flex-end"
          wrap="wrap"
          gap="md"
          pr={{ base: 0, sm: 52 }}
        >
          <div>
            <Title order={1} fz={{ base: 24, sm: 28 }} fw={600}>
              Invoices
            </Title>
            <Text size="sm" c="dimmed" mt={4}>
              Manage invoices, payment status and outstanding amounts.
            </Text>
          </div>

          {can("create invoice") && (
            <Button
              leftSection={<IconPlus size={15} stroke={1.8} />}
              radius="xl"
              h={40}
              px={18}
              onClick={() => redirectTo("invoices.create")}
            >
              Create
            </Button>
          )}
        </Group>
      </div>

      <ContainerBox p={20}>
        <Group justify="space-between" align="center" wrap="wrap" gap="sm" mb="md">
          <Group gap="sm">
            <SearchInput placeholder="Search invoices" search={search} />
            <ArchivedFilterButton />
          </Group>
        </Group>

        {hasItems ? (
          <>
            <Table.ScrollContainer minWidth={920}>
              <Table verticalSpacing="md" horizontalSpacing="md" highlightOnHover>
                <TableHead columns={columns} sort={sort} />
                <Table.Tbody>
                  {items.data.map((item) => (
                    <TableRow key={item.id} item={item} />
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>

            <Group justify="center" mt="lg">
              <Pagination
                current={items.meta.current_page}
                pages={items.meta.last_page}
              />
            </Group>
          </>
        ) : (
          <Center py={56}>
            <Stack align="center" gap="md">
              <EmptyWithIcon
                title="No invoices yet"
                subtitle="Invoices created for your projects will appear here."
                icon={IconFileDollar}
              />
              {can("create invoice") && (
                <Button
                  leftSection={<IconPlus size={15} stroke={1.8} />}
                  radius="xl"
                  h={40}
                  px={18}
                  onClick={() => redirectTo("invoices.create")}
                >
                  Create invoice
                </Button>
              )}
            </Stack>
          </Center>
        )}
      </ContainerBox>
    </Stack>
  );
};

InvoicesIndex.layout = (page) => <Layout title="Invoices">{page}</Layout>;

export default InvoicesIndex;
