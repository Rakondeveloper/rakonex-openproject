import ArchivedFilterButton from "@/components/ArchivedFilterButton";
import Pagination from "@/components/Pagination";
import SearchInput from "@/components/SearchInput";
import TableHead from "@/components/TableHead";
import TableRowEmpty from "@/components/TableRowEmpty";
import ContainerBox from "@/layouts/ContainerBox";
import Layout from "@/layouts/MainLayout";
import { redirectTo, reloadWithQuery } from "@/utils/route";
import { actionColumnVisibility, prepareColumns } from "@/utils/table";
import { usePage } from "@inertiajs/react";
import {
  Badge,
  Box,
  Button,
  Grid,
  Group,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import TableRow from "./TableRow";

const RolesIndex = () => {
  const { items } = usePage().props;

  const columns = prepareColumns([
    { label: "Name", column: "name" },
    { label: "Permissions count", sortable: false },
    {
      label: "Actions",
      sortable: false,
      visible: actionColumnVisibility("role"),
    },
  ]);

  const rows = items.data.length ? (
    items.data.map((item) => <TableRow item={item} key={item.id} />)
  ) : (
    <TableRowEmpty colSpan={columns.length} />
  );

  const search = (search) => reloadWithQuery({ search });
  const sort = (sort) => reloadWithQuery(sort);

  const roles = items.data || [];
  const totalRoles = items.meta?.total ?? roles.length;
  const totalAssignedPermissions = roles.reduce(
    (sum, role) => sum + (Number(role.permissions_count) || 0),
    0
  );
  const zeroPermissionRoles = roles.filter(
    (role) => (Number(role.permissions_count) || 0) === 0
  );
  const highestPermissionCount = roles.reduce(
    (max, role) => Math.max(max, Number(role.permissions_count) || 0),
    0
  );

  return (
    <Stack gap={20}>
      {/* Page Header */}
      <Group justify="space-between" align="flex-end" wrap="wrap" gap="md" pr={{ base: 0, sm: 52 }}>
        <div>
          <Title order={1} fz={{ base: 24, sm: 28 }} fw={600}>
            Roles & Permissions
          </Title>
          <Text size="sm" c="dimmed" mt={4}>
            Manage user roles and their assigned permissions.
          </Text>
        </div>

        {can("create role") && (
          <Button
            leftSection={<IconPlus size={15} stroke={1.8} />}
            radius="xl"
            h={40}
            px={18}
            onClick={() => redirectTo("settings.roles.create")}
          >
            Create role
          </Button>
        )}
      </Group>

      {/* Summary Cards */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing={16}>
        <ContainerBox p={20}>
          <Text fz={13} fw={500} c="dimmed">
            Total Roles
          </Text>
          <Text className="wl-mono" fz={30} fw={600} mt={8} lh={1.1}>
            {totalRoles}
          </Text>
          <Text fz={12} c="dimmed" mt={8}>
            Configured access roles
          </Text>
        </ContainerBox>

        <ContainerBox p={20}>
          <Text fz={13} fw={500} c="dimmed">
            Total Assigned Permissions
          </Text>
          <Text className="wl-mono" fz={30} fw={600} mt={8} lh={1.1}>
            {totalAssignedPermissions}
          </Text>
          <Text fz={12} c="dimmed" mt={8}>
            Across {roles.length} listed roles
          </Text>
        </ContainerBox>

        <ContainerBox p={20}>
          <Group justify="space-between" align="center">
            <Text fz={13} fw={500} c="dimmed">
              Roles Without Permissions
            </Text>
            <Badge
              size="xs"
              styles={{
                root: {
                  backgroundColor:
                    zeroPermissionRoles.length > 0 ? "var(--wl-warm-soft)" : "var(--wl-lime-soft)",
                  color: zeroPermissionRoles.length > 0 ? "#B8471E" : "var(--wl-ink-900)",
                  textTransform: "none",
                },
              }}
            >
              {zeroPermissionRoles.length > 0 ? "Needs review" : "All assigned"}
            </Badge>
          </Group>
          <Text className="wl-mono" fz={30} fw={600} mt={8} lh={1.1}>
            {zeroPermissionRoles.length}
          </Text>
          <Text fz={12} c="dimmed" mt={8}>
            Roles with 0 assigned permissions
          </Text>
        </ContainerBox>
      </SimpleGrid>

      {/* Main Content: 8-col Table + 4-col Permissions Overview */}
      <Grid gutter={16} align="stretch">
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <ContainerBox p={20} h="100%">
            <Group justify="space-between" align="center" wrap="wrap" gap="sm" mb="md">
              <Group gap="sm">
                <SearchInput placeholder="Search roles" search={search} />
                <ArchivedFilterButton />
              </Group>
            </Group>

            <Table.ScrollContainer minWidth={420}>
              <Table verticalSpacing="md" highlightOnHover>
                <TableHead columns={columns} sort={sort} />
                <Table.Tbody>{rows}</Table.Tbody>
              </Table>
            </Table.ScrollContainer>

            <Group justify="flex-end" mt="lg">
              <Pagination
                current={items.meta.current_page}
                pages={items.meta.last_page}
              />
            </Group>
          </ContainerBox>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 4 }}>
          <ContainerBox
            p={20}
            h="100%"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <Group justify="space-between" mb={16}>
                <Text fz={16} fw={600}>
                  Permissions Overview
                </Text>
                <Text fz={12} c="dimmed">
                  Distribution
                </Text>
              </Group>

              <Stack gap={14}>
                {roles.map((role) => {
                  const count = Number(role.permissions_count) || 0;
                  const pct =
                    highestPermissionCount > 0
                      ? Math.round((count / highestPermissionCount) * 100)
                      : 0;
                  const isHighest = count > 0 && count === highestPermissionCount;

                  return (
                    <div key={role.id}>
                      <Group justify="space-between" mb={5}>
                        <Text fz={13} fw={500} tt="capitalize">
                          {role.name}
                        </Text>
                        <Text
                          className="wl-mono"
                          fz={12}
                          fw={600}
                          c={count === 0 ? "#B8471E" : "dimmed"}
                        >
                          {count}
                        </Text>
                      </Group>
                      <Box
                        h={7}
                        style={{
                          backgroundColor: "var(--wl-stone-100)",
                          borderRadius: 999,
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          h="100%"
                          w={`${count === 0 ? 4 : pct}%`}
                          style={{
                            backgroundColor:
                              count === 0
                                ? "var(--wl-warm-500)"
                                : isHighest
                                  ? "var(--wl-lime-300)"
                                  : "var(--wl-ink-900)",
                            borderRadius: 999,
                          }}
                        />
                      </Box>
                    </div>
                  );
                })}

                {roles.length === 0 && (
                  <Text fz={13} c="dimmed" ta="center" py="md">
                    No roles found.
                  </Text>
                )}
              </Stack>
            </div>

            <SimpleGrid cols={2} spacing={10} mt={20}>
              <Box
                p="10px 12px"
                style={{
                  backgroundColor: "var(--wl-stone-100)",
                  borderRadius: "var(--wl-radius-control)",
                }}
              >
                <Text fz={11} c="dimmed">
                  Highest count
                </Text>
                <Text className="wl-mono" fz={18} fw={600}>
                  {highestPermissionCount}
                </Text>
              </Box>
              <Box
                p="10px 12px"
                style={{
                  backgroundColor: "var(--wl-stone-100)",
                  borderRadius: "var(--wl-radius-control)",
                }}
              >
                <Text fz={11} c="dimmed">
                  Zero-perm roles
                </Text>
                <Text className="wl-mono" fz={18} fw={600}>
                  {zeroPermissionRoles.length}
                </Text>
              </Box>
            </SimpleGrid>
          </ContainerBox>
        </Grid.Col>
      </Grid>
    </Stack>
  );
};

RolesIndex.layout = (page) => <Layout title="Roles">{page}</Layout>;

export default RolesIndex;
