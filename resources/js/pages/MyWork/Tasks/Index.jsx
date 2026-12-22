import EmptyWithIcon from "@/components/EmptyWithIcon";
import useTaskFiltersStore from "@/hooks/store/useTaskFiltersStore";
import ContainerBox from "@/layouts/ContainerBox";
import Layout from "@/layouts/MainLayout";
import { isOverdue } from "@/utils/task";
import { usePage } from "@inertiajs/react";
import {
  Accordion,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Center,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
  rem,
} from "@mantine/core";
import { IconRocket, IconStar, IconStarFilled } from "@tabler/icons-react";
import Task from "./Task";
import classes from "./css/Index.module.css";

const TasksIndex = () => {
  let { projects } = usePage().props;
  const { prioritySort, sortHighToLow, sortLowToHigh, clearPrioritySort } =
    useTaskFiltersStore();

  projects = projects.filter((i) => i.tasks.length);

  const allTasks = projects.flatMap((p) => p.tasks || []);
  const completedCount = allTasks.filter((t) => t.completed_at !== null).length;
  const inProgressCount = allTasks.filter((t) => t.completed_at === null).length;
  const overdueCount = allTasks.filter(
    (t) => t.completed_at === null && isOverdue(t)
  ).length;

  let opened = projects.filter((i) => i.favorite).map((i) => i.id.toString());

  if (opened.length === 0) {
    opened = projects[0]?.id.toString() || "";
  }

  return (
    <Stack gap={20}>
      <div>
        <Breadcrumbs fz={14} mb={12}>
          <div>My Work</div>
          <div>Tasks</div>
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
              Tasks assigned to you
            </Title>
            <Text size="sm" c="dimmed" mt={4}>
              All active tasks grouped by project and ordered by priority or due date.
            </Text>
          </div>

          <Group gap="xs" wrap="wrap">
            <Button
              size="xs"
              h={34}
              px={14}
              radius="xl"
              variant={prioritySort === "asc" ? "filled" : "default"}
              onClick={sortHighToLow}
            >
              Priority: High → Low
            </Button>
            <Button
              size="xs"
              h={34}
              px={14}
              radius="xl"
              variant={prioritySort === "desc" ? "filled" : "default"}
              onClick={sortLowToHigh}
            >
              Priority: Low → High
            </Button>
            {prioritySort && (
              <Button
                size="xs"
                h={34}
                px={14}
                radius="xl"
                variant="light"
                onClick={clearPrioritySort}
              >
                Default order
              </Button>
            )}
          </Group>
        </Group>
      </div>

      {/* Task Summary Cards */}
      <SimpleGrid cols={{ base: 2, sm: 4 }} spacing={14}>
        <ContainerBox p={18}>
          <Text fz={12} fw={500} c="dimmed">
            Total assigned
          </Text>
          <Text className="wl-mono" fz={28} fw={600} mt={6} lh={1.1}>
            {allTasks.length}
          </Text>
          <Text fz={12} c="dimmed" mt={6}>
            Across {projects.length} projects
          </Text>
        </ContainerBox>

        <ContainerBox p={18}>
          <Text fz={12} fw={500} c="dimmed">
            In progress
          </Text>
          <Text className="wl-mono" fz={28} fw={600} mt={6} lh={1.1}>
            {inProgressCount}
          </Text>
          <Text fz={12} c="dimmed" mt={6}>
            Active tasks
          </Text>
        </ContainerBox>

        <ContainerBox p={18}>
          <Text fz={12} fw={500} c="dimmed">
            Completed
          </Text>
          <Text className="wl-mono" fz={28} fw={600} mt={6} lh={1.1}>
            {completedCount}
          </Text>
          <Text fz={12} c="dimmed" mt={6}>
            Finished tasks
          </Text>
        </ContainerBox>

        <ContainerBox p={18}>
          <Group justify="space-between" align="center">
            <Text fz={12} fw={500} c="dimmed">
              Overdue
            </Text>
            <Badge
              size="xs"
              styles={{
                root: {
                  backgroundColor:
                    overdueCount > 0 ? "var(--wl-warm-soft)" : "var(--wl-lime-soft)",
                  color: overdueCount > 0 ? "#B8471E" : "var(--wl-ink-900)",
                  textTransform: "none",
                },
              }}
            >
              {overdueCount > 0 ? "Attention" : "On track"}
            </Badge>
          </Group>
          <Text className="wl-mono" fz={28} fw={600} mt={6} lh={1.1}>
            {overdueCount}
          </Text>
          <Text fz={12} c="dimmed" mt={6}>
            Past due date
          </Text>
        </ContainerBox>
      </SimpleGrid>

      {/* Full-width Project Accordion */}
      <Box w="100%">
        {projects.length ? (
          <Accordion variant="separated" radius="md" multiple defaultValue={opened}>
            {projects.map((project) => {
              const projectOverdue = project.tasks.filter(
                (t) => t.completed_at === null && isOverdue(t)
              ).length;
              const projectDone = project.tasks.filter((t) => t.completed_at !== null).length;

              return (
                <Accordion.Item
                  key={project.id}
                  value={project.id.toString()}
                  className={classes.accordionControl}
                >
                  <Accordion.Control
                    icon={
                      project.favorite ? (
                        <IconStarFilled
                          style={{
                            color: "var(--mantine-color-yellow-5)",
                            width: rem(18),
                            height: rem(18),
                          }}
                        />
                      ) : (
                        <IconStar
                          style={{
                            width: rem(18),
                            height: rem(18),
                            color: "var(--wl-gray-500)",
                          }}
                        />
                      )
                    }
                  >
                    <Group justify="space-between" wrap="wrap" gap="sm" pr="sm">
                      <Text fz={17} fw={600}>
                        {project.name}
                      </Text>

                      <Group gap={8}>
                        <Badge
                          size="sm"
                          styles={{
                            root: {
                              backgroundColor: "var(--wl-stone-100)",
                              color: "var(--wl-ink-900)",
                              textTransform: "none",
                            },
                          }}
                        >
                          <span className="wl-mono">{project.tasks.length}</span> tasks
                        </Badge>
                        {projectDone > 0 && (
                          <Badge
                            size="sm"
                            styles={{
                              root: {
                                backgroundColor: "var(--wl-lime-soft)",
                                color: "var(--wl-ink-900)",
                                textTransform: "none",
                              },
                            }}
                          >
                            {projectDone} done
                          </Badge>
                        )}
                        {projectOverdue > 0 && (
                          <Badge
                            size="sm"
                            styles={{
                              root: {
                                backgroundColor: "var(--wl-warm-soft)",
                                color: "#B8471E",
                                textTransform: "none",
                              },
                            }}
                          >
                            {projectOverdue} overdue
                          </Badge>
                        )}
                      </Group>
                    </Group>
                  </Accordion.Control>
                  <Accordion.Panel>
                    <Stack gap={2}>
                      {project.tasks.map((task) => (
                        <Task key={task.id} task={task} />
                      ))}
                    </Stack>
                  </Accordion.Panel>
                </Accordion.Item>
              );
            })}
          </Accordion>
        ) : (
          <ContainerBox p="xl">
            <Center mih={260}>
              <EmptyWithIcon
                title="All caught up!"
                subtitle="No tasks assigned at the moment"
                icon={IconRocket}
              />
            </Center>
          </ContainerBox>
        )}
      </Box>
    </Stack>
  );
};

TasksIndex.layout = (page) => <Layout title="My Tasks">{page}</Layout>;

export default TasksIndex;
