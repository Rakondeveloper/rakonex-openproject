import ArchivedFilterButton from "@/components/ArchivedFilterButton";
import { Label } from "@/components/Label";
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
  ColorSwatch,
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

const LabelsIndex = () => {
  const { items } = usePage().props;

  const columns = prepareColumns([
    { label: "Color", sortable: false },
    { label: "Name", column: "name" },
    {
      label: "Actions",
      sortable: false,
      visible: actionColumnVisibility("label"),
    },
  ]);

  const rows = items.data.length ? (
    items.data.map((item) => <TableRow item={item} key={item.id} />)
  ) : (
    <TableRowEmpty colSpan={columns.length} />
  );

  const search = (search) => reloadWithQuery({ search });
  const sort = (sort) => reloadWithQuery(sort);

  const labels = items.data || [];
  const totalLabels = items.meta?.total ?? labels.length;
  const distinctColors = Array.from(
    new Set(labels.map((l) => (l.color || "").toLowerCase()).filter(Boolean))
  );

  return (
    <Stack gap={20}>
      {/* Page Header */}
      <Group justify="space-between" align="flex-end" wrap="wrap" gap="md" pr={{ base: 0, sm: 52 }}>
        <div>
          <Title order={1} fz={{ base: 24, sm: 28 }} fw={600}>
            Labels & Categories
          </Title>
          <Text size="sm" c="dimmed" mt={4}>
            Manage task labels and their colours.
          </Text>
        </div>

        {can("create label") && (
          <Button
            leftSection={<IconPlus size={15} stroke={1.8} />}
            radius="xl"
            h={40}
            px={18}
            onClick={() => redirectTo("settings.labels.create")}
          >
            Create label
          </Button>
        )}
      </Group>

      {/* Summary Cards */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing={16}>
        <ContainerBox p={20}>
          <Text fz={13} fw={500} c="dimmed">
            Total Labels
          </Text>
          <Text className="wl-mono" fz={30} fw={600} mt={8} lh={1.1}>
            {totalLabels}
          </Text>
          <Text fz={12} c="dimmed" mt={8}>
            Saved task categories
          </Text>
        </ContainerBox>

        <ContainerBox p={20}>
          <Text fz={13} fw={500} c="dimmed">
            Distinct Colours
          </Text>
          <Text className="wl-mono" fz={30} fw={600} mt={8} lh={1.1}>
            {distinctColors.length}
          </Text>
          <Group gap={5} mt={8}>
            {distinctColors.slice(0, 6).map((color) => (
              <ColorSwatch key={color} color={color} size={14} />
            ))}
          </Group>
        </ContainerBox>

        <ContainerBox p={20}>
          <Text fz={13} fw={500} c="dimmed">
            Label Collection
          </Text>
          <Text className="wl-mono" fz={30} fw={600} mt={8} lh={1.1}>
            {labels.length}
          </Text>
          <Text fz={12} c="dimmed" mt={8}>
            Active on current page
          </Text>
        </ContainerBox>
      </SimpleGrid>

      {/* Main Content: 8-col Table + 4-col Label Preview */}
      <Grid gutter={16} align="stretch">
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <ContainerBox p={20} h="100%">
            <Group justify="space-between" align="center" wrap="wrap" gap="sm" mb="md">
              <Group gap="sm">
                <SearchInput placeholder="Search labels" search={search} />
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
                  Label Preview
                </Text>
                <Text fz={12} c="dimmed">
                  Task badges
                </Text>
              </Group>

              <Stack gap="md">
                <Box
                  p="14px"
                  style={{
                    backgroundColor: "var(--wl-stone-100)",
                    borderRadius: "var(--wl-radius-control)",
                  }}
                >
                  <Text fz={11} fw={600} c="dimmed" mb={10} tt="uppercase">
                    Pill badges
                  </Text>
                  <Group gap={8} wrap="wrap">
                    {labels.map((item) => (
                      <Badge
                        key={item.id}
                        size="md"
                        variant="light"
                        leftSection={<ColorSwatch color={item.color} size={10} />}
                        styles={{
                          root: {
                            backgroundColor: "var(--wl-white)",
                            border: "1px solid var(--wl-border)",
                            color: "var(--wl-ink-900)",
                            textTransform: "none",
                            fontWeight: 500,
                          },
                        }}
                      >
                        {item.name}
                      </Badge>
                    ))}
                  </Group>
                </Box>

                <Box
                  p="14px"
                  style={{
                    backgroundColor: "var(--wl-stone-100)",
                    borderRadius: "var(--wl-radius-control)",
                  }}
                >
                  <Text fz={11} fw={600} c="dimmed" mb={10} tt="uppercase">
                    In-task label style
                  </Text>
                  <Group gap={12} wrap="wrap">
                    {labels.map((item) => (
                      <Label key={item.id} name={item.name} color={item.color} size={12} />
                    ))}
                  </Group>
                </Box>

                {labels.length === 0 && (
                  <Text fz={13} c="dimmed" ta="center" py="md">
                    No labels found.
                  </Text>
                )}
              </Stack>
            </div>

            <Box
              p="10px 12px"
              mt={20}
              style={{
                backgroundColor: "var(--wl-stone-100)",
                borderRadius: "var(--wl-radius-control)",
              }}
            >
              <Text fz={11} c="dimmed">
                Labels shown in tasks & filters
              </Text>
              <Text className="wl-mono" fz={16} fw={600}>
                {labels.length} active
              </Text>
            </Box>
          </ContainerBox>
        </Grid.Col>
      </Grid>
    </Stack>
  );
};

LabelsIndex.layout = (page) => <Layout title="Labels">{page}</Layout>;

export default LabelsIndex;
