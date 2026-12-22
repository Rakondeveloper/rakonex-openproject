import EmptyWithIcon from "@/components/EmptyWithIcon";
import ContainerBox from "@/layouts/ContainerBox";
import Layout from "@/layouts/MainLayout";
import { dateTime, diffForHumans } from "@/utils/datetime";
import { redirectTo, reloadWithQuery, reloadWithoutQueryParams } from "@/utils/route";
import { usePage } from "@inertiajs/react";
import {
  Anchor,
  Badge,
  Box,
  Breadcrumbs,
  Center,
  Divider,
  Grid,
  Group,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Timeline,
  Title,
  Tooltip,
} from "@mantine/core";
import {
  IconActivity,
  IconArchive,
  IconCalendarMonth,
  IconCheck,
  IconClock,
  IconEdit,
  IconMessage,
  IconPaperclip,
  IconPlus,
  IconX,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";

const ActivityIndex = () => {
  let { groupedActivities, dropdowns } = usePage().props;

  const [selectedProject, setSelectedProject] = useState(route().params?.project || "0");

  useEffect(() => {
    if (selectedProject > 0) {
      reloadWithQuery({ project: selectedProject });
    } else {
      reloadWithoutQueryParams({ exclude: ["project"] });
    }
  }, [selectedProject]);

  const getIcon = (title) => {
    if (title.includes("archived")) {
      return <IconArchive size={16} stroke={1.7} />;
    }
    if (title.includes("comment")) {
      return <IconMessage size={16} stroke={1.7} />;
    }
    if (title.includes("was changed")) {
      return <IconEdit size={16} stroke={1.7} />;
    }
    if (title.includes("Due date")) {
      return <IconCalendarMonth size={16} stroke={1.7} />;
    }
    if (title.includes("Attachment")) {
      return <IconPaperclip size={16} stroke={1.7} />;
    }
    if (title.includes("Estimation was set")) {
      return <IconClock size={16} stroke={1.7} />;
    }
    if (title.includes("was completed")) {
      return <IconCheck size={16} stroke={1.7} />;
    }
    if (title.includes("uncompleted")) {
      return <IconX size={16} stroke={1.7} />;
    }
    if (title === "New task" || title === "New project" || title.includes("Assigned user")) {
      return <IconPlus size={16} stroke={1.7} />;
    }
    return <IconActivity size={16} stroke={1.7} />;
  };

  const dateKeys = Object.keys(groupedActivities || {});
  const allActivities = dateKeys.flatMap((date) => groupedActivities[date] || []);
  const uniqueProjectsCount = new Set(
    allActivities.map((a) => a.project?.id || a.project_id).filter(Boolean)
  ).size;
  const mostRecentActivity = allActivities[0] || null;

  const eventTypeCounts = allActivities.reduce((acc, item) => {
    const key = item.title || "Activity";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const eventBreakdown = Object.entries(eventTypeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const maxTypeCount = eventBreakdown[0]?.[1] || 1;

  return (
    <Stack gap={20}>
      {/* Page Header & Filter Toolbar */}
      <div>
        <Breadcrumbs fz={14} mb={12}>
          <div>My Work</div>
          <div>Projects activity</div>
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
              Projects activity
            </Title>
            <Text size="sm" c="dimmed" mt={4}>
              Recent updates, task status changes, and collaboration across your projects.
            </Text>
          </div>

          <Select
            size="sm"
            placeholder="Select project"
            allowDeselect={false}
            searchable
            value={selectedProject}
            onChange={(value) => setSelectedProject(value)}
            data={dropdowns.projects}
            w={{ base: "100%", sm: 280 }}
          />
        </Group>
      </div>

      {/* 12-Column Responsive Layout: 8-col Timeline + 4-col Overview */}
      <Grid gutter={20} align="flex-start">
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <ContainerBox p={{ base: 18, sm: 26 }}>
            {dateKeys.length ? (
              <Stack gap={28}>
                {dateKeys.map((date, idx) => (
                  <div key={date}>
                    <Group justify="space-between" align="center" mb="md">
                      <Title order={4} fz={16} fw={600}>
                        {date}
                      </Title>
                      <Badge
                        size="xs"
                        styles={{
                          root: {
                            backgroundColor: "var(--wl-stone-100)",
                            color: "var(--wl-gray-500)",
                            textTransform: "none",
                          },
                        }}
                      >
                        <span className="wl-mono">{groupedActivities[date].length}</span> events
                      </Badge>
                    </Group>

                    <Timeline active={9999} bulletSize={30} lineWidth={2}>
                      {groupedActivities[date].map((activity) => (
                        <Timeline.Item
                          key={activity.id}
                          bullet={getIcon(activity.title)}
                          pb={12}
                        >
                          <Group
                            justify="space-between"
                            align="flex-start"
                            wrap="wrap"
                            gap="xs"
                          >
                            <div style={{ flex: 1, minWidth: 200 }}>
                              <Anchor
                                href="#"
                                fz="sm"
                                fw={600}
                                onClick={(e) => {
                                  e.preventDefault();
                                  redirectTo("projects.tasks.open", [
                                    activity.project.id,
                                    activity.activity_capable.id,
                                  ]);
                                }}
                              >
                                {activity.title}
                              </Anchor>
                              <Text c="dimmed" size="sm" mt={2}>
                                {activity.subtitle}
                              </Text>
                              <Group gap={8} mt={4}>
                                <Anchor
                                  href="#"
                                  fz="xs"
                                  fw={500}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    redirectTo("projects.tasks", [activity.project_id]);
                                  }}
                                >
                                  {activity.project.name}
                                </Anchor>
                              </Group>
                            </div>

                            <Tooltip
                              label={dateTime(activity.created_at)}
                              openDelay={600}
                              withArrow
                            >
                              <Text className="wl-mono" size="xs" c="dimmed">
                                {diffForHumans(activity.created_at)}
                              </Text>
                            </Tooltip>
                          </Group>
                        </Timeline.Item>
                      ))}
                    </Timeline>

                    {idx < dateKeys.length - 1 && <Divider mt="lg" />}
                  </div>
                ))}
              </Stack>
            ) : (
              <Center mih={300}>
                <EmptyWithIcon
                  title="No activities found"
                  subtitle="On projects you have access to"
                  icon={IconActivity}
                />
              </Center>
            )}
          </ContainerBox>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Stack gap={16}>
            <ContainerBox p={20}>
              <Text fz={16} fw={600} mb={14}>
                Activity Overview
              </Text>

              <SimpleGrid cols={2} spacing={10}>
                <Box
                  p="12px 14px"
                  style={{
                    backgroundColor: "var(--wl-stone-100)",
                    borderRadius: "var(--wl-radius-control)",
                  }}
                >
                  <Text fz={11} c="dimmed">
                    Total events
                  </Text>
                  <Text className="wl-mono" fz={24} fw={600} lh={1.2} mt={4}>
                    {allActivities.length}
                  </Text>
                </Box>

                <Box
                  p="12px 14px"
                  style={{
                    backgroundColor: "var(--wl-stone-100)",
                    borderRadius: "var(--wl-radius-control)",
                  }}
                >
                  <Text fz={11} c="dimmed">
                    Projects active
                  </Text>
                  <Text className="wl-mono" fz={24} fw={600} lh={1.2} mt={4}>
                    {uniqueProjectsCount}
                  </Text>
                </Box>
              </SimpleGrid>

              {mostRecentActivity && (
                <Box
                  mt={14}
                  p="12px 14px"
                  style={{
                    backgroundColor: "var(--wl-stone-100)",
                    borderRadius: "var(--wl-radius-control)",
                  }}
                >
                  <Text fz={11} fw={600} c="dimmed" tt="uppercase" mb={4}>
                    Most recent activity
                  </Text>
                  <Text fz={13} fw={600} lineClamp={1}>
                    {mostRecentActivity.title}
                  </Text>
                  <Text fz={12} c="dimmed" lineClamp={1} mt={2}>
                    {mostRecentActivity.project?.name} ·{" "}
                    <span className="wl-mono">
                      {diffForHumans(mostRecentActivity.created_at)}
                    </span>
                  </Text>
                </Box>
              )}
            </ContainerBox>

            {eventBreakdown.length > 0 && (
              <ContainerBox p={20}>
                <Group justify="space-between" mb={14}>
                  <Text fz={16} fw={600}>
                    Event Breakdown
                  </Text>
                  <Text fz={12} c="dimmed">
                    Top types
                  </Text>
                </Group>

                <Stack gap={12}>
                  {eventBreakdown.map(([title, count], index) => {
                    const pct = Math.round((count / maxTypeCount) * 100);
                    return (
                      <div key={title}>
                        <Group justify="space-between" mb={4} wrap="nowrap">
                          <Text fz={13} fw={500} truncate>
                            {title}
                          </Text>
                          <Text className="wl-mono" fz={12} fw={600} c="dimmed">
                            {count}
                          </Text>
                        </Group>
                        <Box
                          h={6}
                          style={{
                            backgroundColor: "var(--wl-stone-100)",
                            borderRadius: 999,
                            overflow: "hidden",
                          }}
                        >
                          <Box
                            h="100%"
                            w={`${pct}%`}
                            style={{
                              backgroundColor:
                                index === 0 ? "var(--wl-lime-300)" : "var(--wl-ink-900)",
                              borderRadius: 999,
                            }}
                          />
                        </Box>
                      </div>
                    );
                  })}
                </Stack>
              </ContainerBox>
            )}
          </Stack>
        </Grid.Col>
      </Grid>
    </Stack>
  );
};

ActivityIndex.layout = (page) => <Layout title="Activity">{page}</Layout>;

export default ActivityIndex;
