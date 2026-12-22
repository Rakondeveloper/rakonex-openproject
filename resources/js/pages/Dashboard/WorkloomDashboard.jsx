import { prefetchRoute, redirectTo } from "@/utils/route";
import { diffForHumans } from "@/utils/datetime";
import { usePage } from "@inertiajs/react";
import {
  ActionIcon,
  Avatar,
  Badge,
  Box,
  Button,
  Grid,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconMessage,
  IconPlus,
  IconStarFilled,
} from "@tabler/icons-react";
import dayjs from "dayjs";

function SegmentedDots({ filled = 0, total = 8, color = "#15171C" }) {
  return (
    <Group gap={4} wrap="nowrap">
      {Array.from({ length: total }).map((_, idx) => (
        <Box
          key={idx}
          style={{
            width: 8,
            height: 8,
            borderRadius: 999,
            backgroundColor: idx < filled ? color : "#E2E4DF",
          }}
        />
      ))}
    </Group>
  );
}

export default function WorkloomDashboard({
  projects = [],
  overdueTasks = [],
  recentlyAssignedTasks = [],
  recentComments = [],
}) {
  const { user } = usePage().props.auth;
  const firstName = user?.name?.split(" ")[0] || "there";

  const hour = dayjs().tz("Asia/Qatar").hour();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const todayLabel = dayjs().tz("Asia/Qatar").format("dddd, D MMMM");

  const focusProject = projects.find((p) => p.favorite) || projects[0] || null;
  const focusTotal = focusProject?.all_tasks_count || 0;
  const focusDone = focusProject?.completed_tasks_count || 0;
  const focusPct = focusTotal > 0 ? Math.round((focusDone / focusTotal) * 100) : 0;
  const focusSegments = Math.round((focusPct / 100) * 10);

  const totalAllTasks = projects.reduce((sum, p) => sum + (p.all_tasks_count || 0), 0);
  const totalCompletedTasks = projects.reduce(
    (sum, p) => sum + (p.completed_tasks_count || 0),
    0
  );
  const overallCompletionPct =
    totalAllTasks > 0 ? Math.round((totalCompletedTasks / totalAllTasks) * 100) : 0;

  return (
    <Stack gap={20}>
      {/* Top Greeting & Actions Row */}
      <Group justify="space-between" align="flex-end" wrap="wrap" gap="md" pr={{ base: 0, sm: 52 }}>
        <div>
          <Text fz={12} c="var(--wl-gray-500)" fw={500} mb={2}>
            {todayLabel} · Rakonex
          </Text>
          <Title order={1} fz={{ base: 24, sm: 28 }} fw={600} c="var(--wl-ink-900)">
            {greeting}, {firstName}
          </Title>
        </div>

        <Group gap={10} wrap="wrap">
          {can("view projects") && (
            <Button
              variant="default"
              size="sm"
              onMouseEnter={() => prefetchRoute("projects.index")}
              onClick={() => redirectTo("projects.index")}
            >
              All projects
            </Button>
          )}
          {can("create project") && (
            <Button
              size="sm"
              leftSection={<IconPlus size={15} stroke={2} />}
              onClick={() => redirectTo("projects.create")}
              styles={{
                root: {
                  backgroundColor: "var(--wl-lime-300)",
                  color: "var(--wl-ink-900)",
                  borderRadius: 999,
                  fontWeight: 600,
                },
              }}
            >
              New project
            </Button>
          )}
        </Group>
      </Group>

      {/* Top Row: Ink Focus Card + 3 Compact KPI Cards */}
      <Grid gutter={16} align="stretch">
        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Box
            p={22}
            h="100%"
            style={{
              backgroundColor: "var(--wl-ink-900)",
              color: "var(--wl-white)",
              borderRadius: "var(--wl-radius-card)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: 196,
            }}
          >
            <Group justify="space-between" align="center">
              <Badge
                size="sm"
                styles={{
                  root: {
                    backgroundColor: "var(--wl-lime-300)",
                    color: "var(--wl-ink-900)",
                    textTransform: "none",
                    fontWeight: 600,
                  },
                }}
              >
                {focusProject?.favorite ? "Starred project" : "Active focus"}
              </Badge>
              <Text fz={12} c="var(--wl-gray-300)" truncate maw={180}>
                {focusProject?.client_company?.name || "Rakonex Workspace"}
              </Text>
            </Group>

            <Box my={14}>
              <Text fz={20} fw={600} c="var(--wl-white)" lineClamp={1}>
                {focusProject ? focusProject.name : "No active projects"}
              </Text>
              <Text fz={13} c="var(--wl-gray-300)" mt={4}>
                {focusProject
                  ? `${focusDone} of ${focusTotal} tasks completed · ${focusProject.overdue_tasks_count || 0} overdue`
                  : "Create a project to start tracking tasks"}
              </Text>
            </Box>

            {/* Segmented Lime Progress Bar */}
            <Box mb={14}>
              <Group gap={5} grow>
                {Array.from({ length: 10 }).map((_, i) => (
                  <Box
                    key={i}
                    style={{
                      height: 6,
                      borderRadius: 999,
                      backgroundColor:
                        i < focusSegments ? "var(--wl-lime-300)" : "rgba(255,255,255,0.14)",
                    }}
                  />
                ))}
              </Group>
            </Box>

            <Group justify="space-between" align="center">
              <Text className="wl-mono" fz={30} fw={600} c="var(--wl-white)" lh={1}>
                {focusProject ? `${focusPct}%` : "0%"}
              </Text>
              {focusProject && (
                <ActionIcon
                  size={38}
                  radius="xl"
                  onMouseEnter={() => prefetchRoute("projects.tasks", focusProject.id)}
                  onClick={() => redirectTo("projects.tasks", focusProject.id)}
                  style={{
                    backgroundColor: "var(--wl-lime-300)",
                    color: "var(--wl-ink-900)",
                  }}
                  aria-label="Open project tasks"
                >
                  <IconArrowUpRight size={18} stroke={2} />
                </ActionIcon>
              )}
            </Group>
          </Box>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 7 }}>
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing={16} h="100%">
            {/* KPI 1: Overdue Tasks */}
            <Box
              p={20}
              style={{
                backgroundColor: "var(--wl-white)",
                border: "1px solid var(--wl-border)",
                borderRadius: "var(--wl-radius-card)",
                boxShadow: "var(--wl-shadow-sm)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Group justify="space-between" align="center">
                <Text fz={13} fw={500} c="var(--wl-gray-500)">
                  Overdue tasks
                </Text>
                <ActionIcon
                  size={28}
                  radius="xl"
                  variant="subtle"
                  bg="var(--wl-stone-100)"
                  c="var(--wl-ink-900)"
                  onClick={() => redirectTo("my-work.tasks.index")}
                  aria-label="View overdue tasks"
                >
                  <IconArrowUpRight size={14} stroke={1.8} />
                </ActionIcon>
              </Group>

              <Text className="wl-mono" fz={34} fw={600} c="var(--wl-ink-900)" my={12} lh={1}>
                {overdueTasks.length}
              </Text>

              <Stack gap={10}>
                <SegmentedDots
                  filled={Math.min(8, overdueTasks.length)}
                  color={overdueTasks.length > 0 ? "#F2794B" : "#15171C"}
                />
                <Group justify="space-between" align="center">
                  <Text fz={12} c="var(--wl-gray-500)">
                    Needs attention
                  </Text>
                  <Badge
                    size="xs"
                    styles={{
                      root: {
                        backgroundColor:
                          overdueTasks.length > 0 ? "var(--wl-warm-soft)" : "var(--wl-stone-100)",
                        color: overdueTasks.length > 0 ? "#B8471E" : "var(--wl-gray-500)",
                        textTransform: "none",
                      },
                    }}
                  >
                    {overdueTasks.length > 0 ? "Action" : "Clear"}
                  </Badge>
                </Group>
              </Stack>
            </Box>

            {/* KPI 2: Completed Tasks */}
            <Box
              p={20}
              style={{
                backgroundColor: "var(--wl-white)",
                border: "1px solid var(--wl-border)",
                borderRadius: "var(--wl-radius-card)",
                boxShadow: "var(--wl-shadow-sm)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Group justify="space-between" align="center">
                <Text fz={13} fw={500} c="var(--wl-gray-500)">
                  Completed tasks
                </Text>
                <ActionIcon
                  size={28}
                  radius="xl"
                  variant="subtle"
                  bg="var(--wl-stone-100)"
                  c="var(--wl-ink-900)"
                  onClick={() => redirectTo("projects.index")}
                  aria-label="View projects"
                >
                  <IconArrowUpRight size={14} stroke={1.8} />
                </ActionIcon>
              </Group>

              <Text className="wl-mono" fz={34} fw={600} c="var(--wl-ink-900)" my={12} lh={1}>
                {totalCompletedTasks}
              </Text>

              <Stack gap={10}>
                <SegmentedDots filled={Math.round((overallCompletionPct / 100) * 8)} />
                <Group justify="space-between" align="center">
                  <Text fz={12} c="var(--wl-gray-500)">
                    Of {totalAllTasks} total
                  </Text>
                  <Badge
                    size="xs"
                    styles={{
                      root: {
                        backgroundColor: "var(--wl-lime-soft)",
                        color: "var(--wl-ink-900)",
                        textTransform: "none",
                      },
                    }}
                  >
                    {overallCompletionPct}%
                  </Badge>
                </Group>
              </Stack>
            </Box>

            {/* KPI 3: Assigned to Me */}
            <Box
              p={20}
              style={{
                backgroundColor: "var(--wl-white)",
                border: "1px solid var(--wl-border)",
                borderRadius: "var(--wl-radius-card)",
                boxShadow: "var(--wl-shadow-sm)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Group justify="space-between" align="center">
                <Text fz={13} fw={500} c="var(--wl-gray-500)">
                  Assigned to me
                </Text>
                <ActionIcon
                  size={28}
                  radius="xl"
                  variant="subtle"
                  bg="var(--wl-stone-100)"
                  c="var(--wl-ink-900)"
                  onClick={() => redirectTo("my-work.tasks.index")}
                  aria-label="View my tasks"
                >
                  <IconArrowUpRight size={14} stroke={1.8} />
                </ActionIcon>
              </Group>

              <Text className="wl-mono" fz={34} fw={600} c="var(--wl-ink-900)" my={12} lh={1}>
                {recentlyAssignedTasks.length}
              </Text>

              <Stack gap={10}>
                <SegmentedDots filled={Math.min(8, recentlyAssignedTasks.length)} />
                <Group justify="space-between" align="center">
                  <Text fz={12} c="var(--wl-gray-500)">
                    Active queue
                  </Text>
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
                    {projects.length} projects
                  </Badge>
                </Group>
              </Stack>
            </Box>
          </SimpleGrid>
        </Grid.Col>
      </Grid>

      {/* Middle Row: Projects Overview + Project Workload / Progress */}
      <Grid gutter={16} align="stretch">
        <Grid.Col span={{ base: 12, lg: 7 }}>
          <Box
            p={22}
            h="100%"
            style={{
              backgroundColor: "var(--wl-white)",
              border: "1px solid var(--wl-border)",
              borderRadius: "var(--wl-radius-card)",
              boxShadow: "var(--wl-shadow-sm)",
            }}
          >
            <Group justify="space-between" mb={16}>
              <Text fz={16} fw={600} c="var(--wl-ink-900)">
                Active projects
              </Text>
              <Group gap={12}>
                <Group gap={6}>
                  <Box w={8} h={8} style={{ borderRadius: 2, backgroundColor: "var(--wl-lime-300)" }} />
                  <Text fz={11} c="var(--wl-gray-500)">
                    On track
                  </Text>
                </Group>
                <Group gap={6}>
                  <Box w={8} h={8} style={{ borderRadius: 2, backgroundColor: "var(--wl-warm-500)" }} />
                  <Text fz={11} c="var(--wl-gray-500)">
                    Has overdue
                  </Text>
                </Group>
              </Group>
            </Group>

            <Stack gap={10}>
              {projects.slice(0, 5).map((project) => {
                const total = project.all_tasks_count || 0;
                const done = project.completed_tasks_count || 0;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                const hasOverdue = (project.overdue_tasks_count || 0) > 0;

                return (
                  <Group
                    key={project.id}
                    p="10px 12px"
                    justify="space-between"
                    wrap="nowrap"
                    onMouseEnter={() => prefetchRoute("projects.tasks", project.id)}
                    onClick={() => redirectTo("projects.tasks", project.id)}
                    style={{
                      backgroundColor: "var(--wl-stone-100)",
                      borderRadius: "var(--wl-radius-task)",
                      cursor: "pointer",
                      transition: "background-color 140ms ease",
                    }}
                  >
                    <Group gap={10} wrap="nowrap" style={{ minWidth: 0, flex: 1 }}>
                      <Avatar
                        size={28}
                        radius="xl"
                        styles={{
                          root: {
                            backgroundColor: project.favorite
                              ? "var(--wl-lime-300)"
                              : "var(--wl-white)",
                            color: "var(--wl-ink-900)",
                            fontSize: 11,
                            fontWeight: 600,
                          },
                          placeholder: {
                            backgroundColor: project.favorite
                              ? "var(--wl-lime-300)"
                              : "var(--wl-white)",
                            color: "var(--wl-ink-900)",
                          },
                        }}
                      >
                        {project.favorite ? (
                          <IconStarFilled size={13} />
                        ) : (
                          project.name.slice(0, 2).toUpperCase()
                        )}
                      </Avatar>
                      <div style={{ minWidth: 0 }}>
                        <Text fz={13} fw={600} c="var(--wl-ink-900)" truncate>
                          {project.name}
                        </Text>
                        <Text fz={11} c="var(--wl-gray-500)" truncate>
                          {project.client_company?.name}
                        </Text>
                      </div>
                    </Group>

                    <Group gap={12} wrap="nowrap">
                      <Box
                        w={{ base: 70, sm: 130 }}
                        h={8}
                        style={{
                          backgroundColor: "#E4E6E1",
                          borderRadius: 999,
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          h="100%"
                          w={`${Math.max(pct, total > 0 ? 8 : 0)}%`}
                          style={{
                            backgroundColor: hasOverdue
                              ? "var(--wl-warm-500)"
                              : "var(--wl-lime-300)",
                            borderRadius: 999,
                          }}
                        />
                      </Box>
                      <Text className="wl-mono" fz={12} fw={600} c="var(--wl-ink-900)" w={48} ta="right">
                        {done}/{total}
                      </Text>
                    </Group>
                  </Group>
                );
              })}

              {projects.length === 0 && (
                <Text fz={13} c="var(--wl-gray-500)" py="md" ta="center">
                  No projects available yet.
                </Text>
              )}
            </Stack>
          </Box>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Box
            p={22}
            h="100%"
            style={{
              backgroundColor: "var(--wl-white)",
              border: "1px solid var(--wl-border)",
              borderRadius: "var(--wl-radius-card)",
              boxShadow: "var(--wl-shadow-sm)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <Group justify="space-between" mb={16}>
                <Text fz={16} fw={600} c="var(--wl-ink-900)">
                  Project completion
                </Text>
                <Text fz={12} c="var(--wl-gray-500)">
                  Tasks done / total
                </Text>
              </Group>

              <Stack gap={14}>
                {projects.slice(0, 4).map((project) => {
                  const total = project.all_tasks_count || 0;
                  const done = project.completed_tasks_count || 0;
                  const overdue = project.overdue_tasks_count || 0;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

                  return (
                    <div key={project.id}>
                      <Group justify="space-between" mb={4}>
                        <Text fz={13} fw={600} c="var(--wl-ink-900)" truncate maw={190}>
                          {project.name}
                        </Text>
                        <Text
                          className="wl-mono"
                          fz={12}
                          c={overdue > 0 ? "#B8471E" : "var(--wl-gray-500)"}
                        >
                          {overdue > 0 ? `${overdue} overdue` : `${pct}%`}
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
                          w={`${pct}%`}
                          style={{
                            backgroundColor:
                              overdue > 0 ? "var(--wl-warm-500)" : "var(--wl-ink-900)",
                            borderRadius: 999,
                          }}
                        />
                      </Box>
                    </div>
                  );
                })}
              </Stack>
            </div>

            <Group
              mt={18}
              p="12px 14px"
              justify="space-between"
              style={{
                backgroundColor: "var(--wl-stone-100)",
                borderRadius: "var(--wl-radius-task)",
              }}
            >
              <div>
                <Text fz={11} c="var(--wl-gray-500)">
                  Overall completion
                </Text>
                <Text className="wl-mono" fz={22} fw={600} c="var(--wl-ink-900)" lh={1.2}>
                  {overallCompletionPct}%
                </Text>
              </div>
              {can("view projects") && (
                <Button
                  size="xs"
                  rightSection={<IconArrowRight size={13} />}
                  onClick={() => redirectTo("projects.index")}
                >
                  Open projects
                </Button>
              )}
            </Group>
          </Box>
        </Grid.Col>
      </Grid>

      {/* Bottom Row: Board Columns (Overdue & Recently Assigned) + Recent Comments */}
      <Grid gutter={16} align="stretch">
        <Grid.Col span={{ base: 12, lg: 7 }}>
          <Box
            p={22}
            h="100%"
            style={{
              backgroundColor: "var(--wl-white)",
              border: "1px solid var(--wl-border)",
              borderRadius: "var(--wl-radius-card)",
              boxShadow: "var(--wl-shadow-sm)",
            }}
          >
            <Group justify="space-between" mb={16}>
              <Text fz={16} fw={600} c="var(--wl-ink-900)">
                My task queue
              </Text>
              <Button
                variant="light"
                size="xs"
                onClick={() => redirectTo("my-work.tasks.index")}
              >
                View all
              </Button>
            </Group>

            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={12}>
              {/* Column 1: Overdue */}
              <Box
                p={12}
                style={{
                  backgroundColor: "var(--wl-stone-100)",
                  borderRadius: "var(--wl-radius-task)",
                }}
              >
                <Group justify="space-between" mb={10}>
                  <Group gap={6}>
                    <Box
                      w={7}
                      h={7}
                      style={{ borderRadius: 999, backgroundColor: "var(--wl-warm-500)" }}
                    />
                    <Text fz={12} fw={600} c="var(--wl-ink-900)">
                      Overdue
                    </Text>
                  </Group>
                  <Text className="wl-mono" fz={11} fw={600} c="var(--wl-gray-500)">
                    {overdueTasks.length}
                  </Text>
                </Group>

                <Stack gap={8}>
                  {overdueTasks.slice(0, 3).map((task) => (
                    <Box
                      key={task.id}
                      p={12}
                      onClick={() => redirectTo("projects.tasks.open", [task.project_id, task.id])}
                      style={{
                        backgroundColor: "var(--wl-white)",
                        borderRadius: "var(--wl-radius-control)",
                        border: "1px solid var(--wl-border)",
                        cursor: "pointer",
                      }}
                    >
                      <Badge
                        size="xs"
                        mb={6}
                        styles={{
                          root: {
                            backgroundColor: "var(--wl-warm-soft)",
                            color: "#B8471E",
                            textTransform: "none",
                          },
                        }}
                      >
                        {task.task_group?.name || "Overdue"}
                      </Badge>
                      <Text fz={13} fw={600} c="var(--wl-ink-900)" lineClamp={2}>
                        {task.name}
                      </Text>
                      <Group justify="space-between" mt={8}>
                        <Text fz={11} c="var(--wl-gray-500)" truncate maw={120}>
                          {task.project?.name}
                        </Text>
                        <Text className="wl-mono" fz={11} c="#B8471E">
                          {diffForHumans(task.due_on)}
                        </Text>
                      </Group>
                    </Box>
                  ))}
                  {overdueTasks.length === 0 && (
                    <Text fz={12} c="var(--wl-gray-500)" ta="center" py="md">
                      No overdue tasks
                    </Text>
                  )}
                </Stack>
              </Box>

              {/* Column 2: Recently Assigned */}
              <Box
                p={12}
                style={{
                  backgroundColor: "var(--wl-stone-100)",
                  borderRadius: "var(--wl-radius-task)",
                }}
              >
                <Group justify="space-between" mb={10}>
                  <Group gap={6}>
                    <Box
                      w={7}
                      h={7}
                      style={{ borderRadius: 999, backgroundColor: "var(--wl-lime-300)" }}
                    />
                    <Text fz={12} fw={600} c="var(--wl-ink-900)">
                      Recently assigned
                    </Text>
                  </Group>
                  <Text className="wl-mono" fz={11} fw={600} c="var(--wl-gray-500)">
                    {recentlyAssignedTasks.length}
                  </Text>
                </Group>

                <Stack gap={8}>
                  {recentlyAssignedTasks.slice(0, 3).map((task) => (
                    <Box
                      key={task.id}
                      p={12}
                      onClick={() => redirectTo("projects.tasks.open", [task.project_id, task.id])}
                      style={{
                        backgroundColor: "var(--wl-white)",
                        borderRadius: "var(--wl-radius-control)",
                        border: "1px solid var(--wl-border)",
                        cursor: "pointer",
                      }}
                    >
                      <Badge
                        size="xs"
                        mb={6}
                        styles={{
                          root: {
                            backgroundColor: "var(--wl-lime-soft)",
                            color: "var(--wl-ink-900)",
                            textTransform: "none",
                          },
                        }}
                      >
                        {task.task_group?.name || "Assigned"}
                      </Badge>
                      <Text fz={13} fw={600} c="var(--wl-ink-900)" lineClamp={2}>
                        {task.name}
                      </Text>
                      <Group justify="space-between" mt={8}>
                        <Text fz={11} c="var(--wl-gray-500)" truncate maw={120}>
                          {task.project?.name}
                        </Text>
                        <Text className="wl-mono" fz={11} c="var(--wl-gray-500)">
                          {diffForHumans(task.assigned_at)}
                        </Text>
                      </Group>
                    </Box>
                  ))}
                  {recentlyAssignedTasks.length === 0 && (
                    <Text fz={12} c="var(--wl-gray-500)" ta="center" py="md">
                      No recent assignments
                    </Text>
                  )}
                </Stack>
              </Box>
            </SimpleGrid>
          </Box>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 5 }}>
          <Box
            p={22}
            h="100%"
            style={{
              backgroundColor: "var(--wl-white)",
              border: "1px solid var(--wl-border)",
              borderRadius: "var(--wl-radius-card)",
              boxShadow: "var(--wl-shadow-sm)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <Group justify="space-between" mb={16}>
                <Text fz={16} fw={600} c="var(--wl-ink-900)">
                  Recent comments
                </Text>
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
                  {recentComments.length} updates
                </Badge>
              </Group>

              <Stack gap={10}>
                {recentComments.slice(0, 4).map((comment) => (
                  <Box
                    key={comment.id}
                    p="10px 12px"
                    onClick={() =>
                      comment.task &&
                      redirectTo("projects.tasks.open", [comment.task.project_id, comment.task.id])
                    }
                    style={{
                      backgroundColor: "var(--wl-stone-100)",
                      borderRadius: "var(--wl-radius-control)",
                      cursor: comment.task ? "pointer" : "default",
                    }}
                  >
                    <Group justify="space-between" wrap="nowrap" mb={2}>
                      <Text fz={12} fw={600} c="var(--wl-ink-900)" truncate>
                        {comment.user?.name}
                      </Text>
                      <Text className="wl-mono" fz={11} c="var(--wl-gray-500)">
                        {diffForHumans(comment.created_at)}
                      </Text>
                    </Group>
                    <Text fz={12} c="var(--wl-gray-500)" truncate>
                      {comment.task?.name} · {comment.task?.project?.name}
                    </Text>
                  </Box>
                ))}

                {recentComments.length === 0 && (
                  <Stack align="center" justify="center" py="xl" gap={6}>
                    <IconMessage size={24} stroke={1.5} color="var(--wl-gray-300)" />
                    <Text fz={13} fw={500} c="var(--wl-gray-500)">
                      No recent comments on your tasks
                    </Text>
                  </Stack>
                )}
              </Stack>
            </div>

            <SimpleGrid cols={2} spacing={10} mt={16}>
              <Box
                p="10px 12px"
                style={{
                  backgroundColor: "var(--wl-stone-100)",
                  borderRadius: "var(--wl-radius-control)",
                }}
              >
                <Text fz={11} c="var(--wl-gray-500)">
                  Total projects
                </Text>
                <Text className="wl-mono" fz={18} fw={600} c="var(--wl-ink-900)">
                  {projects.length}
                </Text>
              </Box>
              <Box
                p="10px 12px"
                style={{
                  backgroundColor: "var(--wl-stone-100)",
                  borderRadius: "var(--wl-radius-control)",
                }}
              >
                <Text fz={11} c="var(--wl-gray-500)">
                  Remaining tasks
                </Text>
                <Text className="wl-mono" fz={18} fw={600} c="var(--wl-ink-900)">
                  {Math.max(0, totalAllTasks - totalCompletedTasks)}
                </Text>
              </Box>
            </SimpleGrid>
          </Box>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
