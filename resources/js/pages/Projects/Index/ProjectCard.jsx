import { stopOnIgnoreLink } from "@/utils/domEvents";
import { getInitials } from "@/utils/user";
import { Link } from "@inertiajs/react";
import { Avatar, Box, Card, Group, Progress, Text, Tooltip } from "@mantine/core";
import ToggleFavorite from "./FavoriteToggle";
import ProjectCardActions from "./ProjectCardActions";
import classes from "./css/ProjectCard.module.css";

export default function ProjectCard({ item }) {
  const totalTasks = item.all_tasks_count || 0;
  const completedPercent = totalTasks > 0 ? (item.completed_tasks_count / totalTasks) * 100 : 0;
  const overduePercent = totalTasks > 0 ? (item.overdue_tasks_count / totalTasks) * 100 : 0;
  const completedRounded = Math.round(completedPercent);

  return (
    <Link
      href={route("projects.tasks", item.id)}
      prefetch
      cacheFor="30s"
      className={classes.link}
      onClick={stopOnIgnoreLink}
    >
      <Card withBorder padding="xl" radius="md" h="100%" className={classes.card}>
        <div className={classes.body}>
          {/* Header */}
          <div>
            <Group justify="space-between" align="flex-start" wrap="nowrap" gap="sm">
              <Text fz={20} fw={600} lh={1.3} lineClamp={2} className={classes.title}>
                {item.name}
              </Text>
              <Box className={classes.favoriteSlot}>
                <ToggleFavorite item={item} />
              </Box>
            </Group>

            <Text fz="sm" fw={500} c="dimmed" mt={4} truncate>
              {item.client_company?.name}
            </Text>
          </div>

          {/* Main Content */}
          <div className={classes.main}>
            {item.description?.length > 0 ? (
              <Tooltip
                label={item.description}
                multiline
                w={300}
                openDelay={400}
                withArrow
                disabled={item.description.length < 95}
              >
                <Text fz="sm" c="dimmed" lineClamp={2} mih={42} title={item.description}>
                  {item.description}
                </Text>
              </Tooltip>
            ) : (
              <Text fz="sm" c="dimmed" opacity={0.5} mih={42}>
                No description provided.
              </Text>
            )}

            <Box mt="md">
              <Group justify="space-between" mb={6}>
                <Text c="dimmed" fz="sm">
                  Completed tasks:{" "}
                  <Text span fw={600} c="bright" className="wl-mono">
                    {item.completed_tasks_count} / {item.all_tasks_count}
                  </Text>
                </Text>
                <Text fz="xs" fw={600} c="dimmed" className="wl-mono">
                  {completedRounded}%
                </Text>
              </Group>

              <Progress.Root size="md" radius="xl">
                <Tooltip label={`Completed: ${item.completed_tasks_count}`} withArrow>
                  <Progress.Section value={completedPercent} color="blue" />
                </Tooltip>
                <Tooltip label={`Overdue: ${item.overdue_tasks_count}`} withArrow>
                  <Progress.Section value={overduePercent} color="red" />
                </Tooltip>
                <Progress.Section
                  value={Math.max(0, 100 - (completedPercent + overduePercent))}
                  color="gray"
                />
              </Progress.Root>
            </Box>
          </div>

          {/* Footer */}
          <Group justify="space-between" align="center" wrap="nowrap" className={classes.footer}>
            <Avatar.Group spacing="sm">
              {item.users_with_access.slice(0, 4).map((user) => (
                <Tooltip key={user.id} label={user.name} openDelay={300} withArrow>
                  <Avatar
                    src={user.avatar}
                    radius="xl"
                    size={32}
                    style={{ cursor: "default" }}
                    data-ignore-link
                    className={classes.avatar}
                  >
                    {getInitials(user.name)}
                  </Avatar>
                </Tooltip>
              ))}
              {item.users_with_access.length - 4 > 0 && (
                <Avatar radius="xl" size={32}>
                  +{item.users_with_access.length - 4}
                </Avatar>
              )}
            </Avatar.Group>

            <ProjectCardActions item={item} />
          </Group>
        </div>
      </Card>
    </Link>
  );
}
