import { redirectTo } from "@/utils/route";
import { DARK_MODE_ENABLED } from "@/utils/theme";
import { getInitials } from "@/utils/user";
import { router, usePage } from "@inertiajs/react";
import {
  Avatar,
  Group,
  Menu,
  Text,
  UnstyledButton,
  rem,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import { upperFirst } from "@mantine/hooks";
import {
  IconBell,
  IconChevronRight,
  IconLogout,
  IconMoon,
  IconSun,
  IconUser,
} from "@tabler/icons-react";
import classes from "./css/UserButton.module.css";

export default function UserButton({ compact = false, workloomExpanded = false }) {
  const { user } = usePage().props.auth;
  const { setColorScheme } = useMantineColorScheme({ keepTransition: true });
  const computedColorScheme = useComputedColorScheme();

  const logout = () => {
    router.delete(route("logout"), {
      onSuccess: redirectTo("auth.login.form"),
    });
  };

  return (
    <Menu
      position={compact || workloomExpanded ? "right-end" : "right"}
      offset={10}
      withArrow
      width={200}
      shadow="md"
      styles={{ dropdown: { translate: compact || workloomExpanded ? "0 0" : "0 -12px" } }}
    >
      <Menu.Target>
        {compact ? (
          <UnstyledButton aria-label={user.name}>
            <Avatar
              src={user.avatar}
              radius="xl"
              size={38}
              styles={{
                root: {
                  backgroundColor: "var(--wl-lime-300)",
                  color: "var(--wl-ink-900)",
                  fontWeight: 600,
                  fontSize: 12,
                },
                placeholder: {
                  backgroundColor: "var(--wl-lime-300)",
                  color: "var(--wl-ink-900)",
                  fontWeight: 600,
                },
              }}
              alt={user.name}
            >
              {getInitials(user.name)}
            </Avatar>
          </UnstyledButton>
        ) : workloomExpanded ? (
          <UnstyledButton
            w="100%"
            p="8px 10px"
            style={{
              borderRadius: 12,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              color: "var(--wl-white)",
            }}
          >
            <Group wrap="nowrap" gap={10}>
              <Avatar
                src={user.avatar}
                radius="xl"
                size={34}
                styles={{
                  root: {
                    backgroundColor: "var(--wl-lime-300)",
                    color: "var(--wl-ink-900)",
                    fontWeight: 600,
                    fontSize: 12,
                  },
                  placeholder: {
                    backgroundColor: "var(--wl-lime-300)",
                    color: "var(--wl-ink-900)",
                    fontWeight: 600,
                  },
                }}
                alt={user.name}
              >
                {getInitials(user.name)}
              </Avatar>

              <div style={{ flex: 1, minWidth: 0 }}>
                <Text size="sm" fw={500} c="var(--wl-white)" truncate>
                  {user.name}
                </Text>
                <Text c="var(--wl-gray-300)" size="xs" truncate>
                  {user.job_title}
                </Text>
              </div>

              <IconChevronRight
                style={{ width: rem(14), height: rem(14), color: "var(--wl-gray-300)" }}
                stroke={1.6}
              />
            </Group>
          </UnstyledButton>
        ) : (
          <UnstyledButton className={classes.user} bg="var(--mantine-color-dark-7)">
            <Group>
              <Avatar src={user.avatar} radius="xl" color="blue" alt={user.name}>
                {getInitials(user.name)}
              </Avatar>

              <div style={{ flex: 1 }}>
                <Text size="sm" fw={500}>
                  {user.name}
                </Text>

                <Text c="dimmed" size="xs">
                  {user.job_title}
                </Text>
              </div>

              <IconChevronRight style={{ width: rem(14), height: rem(14) }} stroke={1.5} />
            </Group>
          </UnstyledButton>
        )}
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Account</Menu.Label>
        <Menu.Item
          leftSection={<IconUser style={{ width: rem(14), height: rem(14) }} />}
          onClick={() => redirectTo("account.profile.edit")}
        >
          My Profile
        </Menu.Item>
        <Menu.Item
          leftSection={<IconBell style={{ width: rem(14), height: rem(14) }} />}
          onClick={() => redirectTo("notifications")}
        >
          Notifications
        </Menu.Item>

        {DARK_MODE_ENABLED && (
          <>
            <Menu.Divider />

            <Menu.Item
              leftSection={
                computedColorScheme === "light" ? (
                  <IconSun style={{ width: rem(14), height: rem(14) }} />
                ) : (
                  <IconMoon style={{ width: rem(14), height: rem(14) }} />
                )
              }
              onClick={() => setColorScheme(computedColorScheme === "light" ? "dark" : "light")}
            >
              {upperFirst(computedColorScheme)} mode
            </Menu.Item>
          </>
        )}

        <Menu.Divider />

        <Menu.Item
          color="red"
          leftSection={<IconLogout style={{ width: rem(14), height: rem(14) }} />}
          onClick={logout}
        >
          Logout
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
