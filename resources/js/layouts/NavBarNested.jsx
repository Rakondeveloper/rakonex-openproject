import Logo from "@/components/Logo";
import useNavigationStore from "@/hooks/store/useNavigationStore";
import { redirectTo } from "@/utils/route";
import { DARK_MODE_ENABLED } from "@/utils/theme";
import { usePage } from "@inertiajs/react";
import {
  ActionIcon,
  Box,
  Divider,
  Group,
  ScrollArea,
  Stack,
  Text,
  Tooltip,
  UnstyledButton,
  useComputedColorScheme,
  useMantineColorScheme,
} from "@mantine/core";
import {
  IconBuildingSkyscraper,
  IconFileDollar,
  IconGauge,
  IconLayoutList,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconListDetails,
  IconMenu2,
  IconMoon,
  IconReportAnalytics,
  IconSettings,
  IconSun,
  IconUsers,
  IconX,
} from "@tabler/icons-react";
import { useEffect } from "react";
import NavbarLinksGroup from "./NavbarLinksGroup";
import UserButton from "./UserButton";
import classes from "./css/NavBarNested.module.css";

export default function Sidebar({ mobileHeader = false, forceExpanded = false }) {
  const { version } = usePage().props;
  const {
    items,
    setItems,
    collapsed,
    toggleCollapsed,
    setMobileOpened,
    closeMobile,
  } = useNavigationStore();
  const computedColorScheme = useComputedColorScheme();
  const { setColorScheme } = useMantineColorScheme({ keepTransition: true });
  const isLight = computedColorScheme === "light";

  useEffect(() => {
    setItems([
      {
        label: "Dashboard",
        icon: IconGauge,
        link: route("dashboard"),
        active: route().current("dashboard"),
        visible: true,
      },
      {
        label: "Projects",
        icon: IconListDetails,
        link: route("projects.index"),
        active: route().current("projects.*"),
        visible: can("view projects"),
      },
      {
        label: "My Work",
        icon: IconLayoutList,
        active: route().current("my-work.*"),
        opened: route().current("my-work.*"),
        visible: can("view tasks") || can("view activities"),
        links: [
          {
            label: "Tasks",
            link: route("my-work.tasks.index"),
            active: route().current("my-work.tasks.*"),
            visible: can("view tasks"),
          },
          {
            label: "Activity",
            link: route("my-work.activity.index"),
            active: route().current("my-work.activity.*"),
            visible: can("view activities"),
          },
        ],
      },
      {
        label: "Clients",
        icon: IconBuildingSkyscraper,
        active: route().current("clients.*"),
        opened: route().current("clients.*"),
        visible: can("view client users") || can("view client companies"),
        links: [
          {
            label: "Users",
            link: route("clients.users.index"),
            active: route().current("clients.users.*"),
            visible: can("view client users"),
          },
          {
            label: "Companies",
            link: route("clients.companies.index"),
            active: route().current("clients.companies.*"),
            visible: can("view client companies"),
          },
        ],
      },
      {
        label: "Users",
        icon: IconUsers,
        link: route("users.index"),
        active: route().current("users.*"),
        visible: can("view users"),
      },
      {
        label: "Invoices",
        icon: IconFileDollar,
        link: route("invoices.index"),
        active: route().current("invoices.*"),
        visible: can("view invoices"),
      },
      {
        label: "Reports",
        icon: IconReportAnalytics,
        active: route().current("reports.*"),
        opened: route().current("reports.*"),
        visible:
          can("view logged time sum report") ||
          can("view daily logged time report") ||
          can("view fixed price sum report"),
        links: [
          {
            label: "Logged time sum",
            link: route("reports.logged-time.sum"),
            active: route().current("reports.logged-time.sum"),
            visible: can("view logged time sum report"),
          },
          {
            label: "Daily logged time",
            link: route("reports.logged-time.daily"),
            active: route().current("reports.logged-time.daily"),
            visible: can("view daily logged time report"),
          },
          {
            label: "Fixed price sum",
            link: route("reports.fixed-price.sum"),
            active: route().current("reports.fixed-price.sum"),
            visible: can("view fixed price sum report"),
          },
        ],
      },
      {
        label: "Settings",
        icon: IconSettings,
        active: route().current("settings.*"),
        opened: route().current("settings.*"),
        visible: can("view owner company") || can("view roles") || can("view labels"),
        links: [
          {
            label: "Company",
            link: route("settings.company.edit"),
            active: route().current("settings.company.*"),
            visible: can("view owner company"),
          },
          {
            label: "Roles",
            link: route("settings.roles.index"),
            active: route().current("settings.roles.*"),
            visible: can("view roles"),
          },
          {
            label: "Labels",
            link: route("settings.labels.index"),
            active: route().current("settings.labels.*"),
            visible: can("view labels"),
          },
        ],
      },
    ]);
  }, []);

  /* Mobile top bar (<= 576px) in Light Mode */
  if (isLight && mobileHeader) {
    return (
      <Group
        h="100%"
        px="md"
        justify="space-between"
        wrap="nowrap"
        className={classes.railHorizontal}
      >
        <Group gap={10} wrap="nowrap">
          <ActionIcon
            variant="subtle"
            className={classes.railUtilityBtn}
            onClick={() => setMobileOpened(true)}
            aria-label="Open navigation menu"
          >
            <IconMenu2 size={20} stroke={1.7} />
          </ActionIcon>

          <Box
            onClick={() => redirectTo("dashboard")}
            className={classes.brandTile}
            style={{ width: 34, height: 34, borderRadius: 10 }}
            role="button"
            tabIndex={0}
            aria-label="Rakonex Dashboard"
          >
            <Logo variant="icon" height={20} />
          </Box>

          <Text fz={15} fw={600} c="var(--wl-white)">
            Rakonex
          </Text>
        </Group>

        <Group gap={8} wrap="nowrap">
          {DARK_MODE_ENABLED && (
            <ActionIcon
              variant="subtle"
              className={classes.railUtilityBtn}
              onClick={() => setColorScheme("dark")}
              aria-label="Switch to Dark mode"
            >
              <IconMoon size={18} stroke={1.6} />
            </ActionIcon>
          )}
          <UserButton compact />
        </Group>
      </Group>
    );
  }

  /* Desktop / Tablet / Mobile Drawer Light Mode Workloom Sidebar */
  if (isLight) {
    const isCollapsed = forceExpanded ? false : collapsed;

    return (
      <nav
        className={`${classes.railNavbar} ${
          !isCollapsed ? classes.railNavbarExpanded : ""
        }`}
      >
        {/* Top Brand + Collapse Toggle */}
        {isCollapsed ? (
          <Stack align="center" gap={10}>
            <Tooltip label={`Rakonex v${version}`} position="right">
              <Box
                onClick={() => redirectTo("dashboard")}
                className={classes.brandTile}
                role="button"
                tabIndex={0}
                aria-label="Rakonex Dashboard"
              >
                <Logo variant="icon" height={26} />
              </Box>
            </Tooltip>
          </Stack>
        ) : (
          <Group justify="space-between" wrap="nowrap" px={4}>
            <Group
              gap={10}
              wrap="nowrap"
              style={{ cursor: "pointer" }}
              onClick={() => {
                redirectTo("dashboard");
                closeMobile();
              }}
            >
              <Box className={classes.brandTile} style={{ width: 36, height: 36 }}>
                <Logo variant="icon" height={22} />
              </Box>
              <div>
                <Text fz={15} fw={600} c="var(--wl-white)" lh={1.1}>
                  Rakonex
                </Text>
                <Text fz={11} c="var(--wl-gray-300)" className="wl-mono">
                  v{version}
                </Text>
              </div>
            </Group>

            {forceExpanded ? (
              <ActionIcon
                variant="subtle"
                className={classes.railUtilityBtn}
                onClick={closeMobile}
                aria-label="Close navigation menu"
              >
                <IconX size={18} stroke={1.7} />
              </ActionIcon>
            ) : (
              <Tooltip label="Collapse sidebar" position="right">
                <ActionIcon
                  variant="subtle"
                  className={classes.railUtilityBtn}
                  onClick={toggleCollapsed}
                  aria-label="Collapse sidebar"
                >
                  <IconLayoutSidebarLeftCollapse size={18} stroke={1.6} />
                </ActionIcon>
              </Tooltip>
            )}
          </Group>
        )}

        {/* Navigation Links */}
        <ScrollArea className={classes.railLinks} scrollbarSize={4}>
          <Stack align={isCollapsed ? "center" : "stretch"} gap={6}>
            {items
              .filter((i) => i.visible)
              .map((item) => (
                <NavbarLinksGroup
                  key={item.label}
                  item={item}
                  compact={isCollapsed}
                  workloomExpanded={!isCollapsed}
                />
              ))}
          </Stack>
        </ScrollArea>

        {/* Bottom Utility: Expand Toggle (when collapsed), Theme Switcher, User Profile */}
        <Stack align={isCollapsed ? "center" : "stretch"} gap={8} pt={8}>
          <Divider color="rgba(255, 255, 255, 0.08)" w="100%" />

          {isCollapsed && !forceExpanded && (
            <Tooltip label="Expand sidebar" position="right">
              <ActionIcon
                variant="subtle"
                className={classes.railUtilityBtn}
                onClick={toggleCollapsed}
                aria-label="Expand sidebar"
              >
                <IconLayoutSidebarLeftExpand size={18} stroke={1.6} />
              </ActionIcon>
            </Tooltip>
          )}

          {isCollapsed ? (
            <>
              {DARK_MODE_ENABLED && (
                <Tooltip label="Switch to Dark mode" position="right">
                  <ActionIcon
                    variant="subtle"
                    className={classes.railUtilityBtn}
                    onClick={() => setColorScheme("dark")}
                    aria-label="Switch to Dark mode"
                  >
                    <IconSun size={18} stroke={1.6} />
                  </ActionIcon>
                </Tooltip>
              )}
              <UserButton compact />
            </>
          ) : (
            <>
              {DARK_MODE_ENABLED && (
                <UnstyledButton
                  className={classes.railUtilityRow}
                  onClick={() => setColorScheme("dark")}
                >
                  <IconSun size={18} stroke={1.6} />
                  <span>Dark mode</span>
                </UnstyledButton>
              )}
              <UserButton workloomExpanded />
            </>
          )}
        </Stack>
      </nav>
    );
  }

  /* Dark Mode: Preserved Unchanged */
  return (
    <nav className={classes.navbar}>
      <div className={classes.header}>
        <Group justify="space-between" wrap="nowrap">
          <Logo height={44} />
          <Text size="xs" className={classes.version}>
            v{version}
          </Text>
        </Group>
      </div>

      <ScrollArea className={classes.links}>
        <div className={classes.linksInner}>
          {items
            .filter((i) => i.visible)
            .map((item) => (
              <NavbarLinksGroup key={item.label} item={item} />
            ))}
        </div>
      </ScrollArea>

      <div className={classes.footer}>
        <UserButton />
      </div>
    </nav>
  );
}
