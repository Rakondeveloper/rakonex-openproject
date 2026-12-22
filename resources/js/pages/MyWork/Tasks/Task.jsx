import { Label } from "@/components/Label";
import TaskGroupLabel from "@/components/TaskGroupLabel";
import { diffForHumans } from "@/utils/datetime";
import { redirectTo } from "@/utils/route";
import { isOverdue } from "@/utils/task";
import { getTaskPriorityConfig } from "@/utils/taskPriority";
import { shortName } from "@/utils/user";
import { Link } from "@inertiajs/react";
import { Box, Group, Pill, Text, Tooltip } from "@mantine/core";
import classes from "./css/Task.module.css";

export default function Task({ task }) {
  const priorityConfig = getTaskPriorityConfig(task.priority);

  return (
    <Box className={`${classes.task} ${task.completed_at !== null ? classes.completed : ""}`}>
      {/* 1. Task Status */}
      <div className={classes.statusCell}>
        <Tooltip label="Task group" openDelay={800} withArrow>
          <TaskGroupLabel size="sm">{task.task_group.name}</TaskGroupLabel>
        </Tooltip>
      </div>

      {/* 2. Assigned User */}
      <div className={classes.userCell}>
        {task.assigned_to_user && (
          <Link
            href={route("users.edit", task.assigned_to_user.id)}
            style={{ textDecoration: "none" }}
          >
            <Tooltip label={task.assigned_to_user.name} openDelay={800} withArrow>
              <Pill size="sm" className={classes.user}>
                {shortName(task.assigned_to_user.name)}
              </Pill>
            </Tooltip>
          </Link>
        )}
      </div>

      {/* 3. Task Number & Title */}
      <div className={classes.titleCell}>
        {priorityConfig && (
          <Tooltip label={priorityConfig.label} withArrow openDelay={300}>
            <span
              aria-label={priorityConfig.label}
              className={`inline-block h-2 w-2 shrink-0 rounded-full bg-${priorityConfig.color}-5`}
            />
          </Tooltip>
        )}

        <Text
          className="wl-mono"
          size="xs"
          c="dimmed"
          fw={600}
          style={{ flexShrink: 0 }}
        >
          #{task.number}
        </Text>

        <Tooltip
          disabled={!isOverdue(task)}
          label={`${diffForHumans(task.due_on, true)} overdue`}
          openDelay={800}
          withArrow
        >
          <Text
            className={classes.name}
            size="sm"
            fw={500}
            c={isOverdue(task) && task.completed_at === null ? "red" : ""}
            onClick={() => redirectTo("projects.tasks.open", [task.project_id, task.id])}
          >
            {task.name}
          </Text>
        </Tooltip>
      </div>

      {/* 4. Associated Labels */}
      <div className={classes.labelsCell}>
        {task.labels.length > 0 && (
          <Group gap={10} wrap="wrap">
            {task.labels.map((label) => (
              <Label key={label.id} name={label.name} color={label.color} />
            ))}
          </Group>
        )}
      </div>
    </Box>
  );
}
