import FlashNotification from "@/components/FlashNotification";
import useNavigationStore from "@/hooks/store/useNavigationStore";
import useNotificationsStore from "@/hooks/store/useNotificationsStore";
import useAuthorization from "@/hooks/useAuthorization";
import useWebSockets from "@/hooks/useWebSockets";
import NavBarNested from "@/layouts/NavBarNested";
import Notifications from "@/layouts/Notifications";
import { Head, router, usePage } from "@inertiajs/react";
import { AppShell, Drawer, useComputedColorScheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useEffect, useState } from "react";

export default function MainLayout({ children, title }) {
  window.can = useAuthorization().can;

  const { initUserWebSocket } = useWebSockets();
  const { notifications } = usePage().props.auth;
  const { setNotifications } = useNotificationsStore();
  const { collapsed, mobileOpened, closeMobile } = useNavigationStore();
  const [navigating, setNavigating] = useState(false);
  const computedColorScheme = useComputedColorScheme();
  const isLight = computedColorScheme === "light";
  const isMobile = useMediaQuery("(max-width: 576px)");

  useEffect(() => {
    setNotifications(notifications);

    return initUserWebSocket();
  }, []);

  useEffect(() => {
    let showTimer = null;

    const removeStart = router.on("start", (event) => {
      if (event.detail.visit.prefetch) return;
      showTimer = setTimeout(() => setNavigating(true), 120);
    });

    const removeFinish = router.on("finish", () => {
      if (showTimer) {
        clearTimeout(showTimer);
        showTimer = null;
      }
      setNavigating(false);
      closeMobile();
    });

    return () => {
      if (showTimer) clearTimeout(showTimer);
      removeStart();
      removeFinish();
    };
  }, []);

  if (isLight) {
    const sidebarWidth = collapsed ? 88 : 256;

    return (
      <AppShell
        header={isMobile ? { height: 60 } : undefined}
        navbar={
          isMobile
            ? undefined
            : { width: sidebarWidth, breakpoint: "xs", collapsed: { mobile: false } }
        }
        padding={isMobile ? "md" : "xl"}
        styles={{
          main: {
            backgroundColor: "var(--wl-stone-50)",
            minHeight: "100dvh",
            maxWidth: "100vw",
            overflowX: "hidden",
            transition: "padding 200ms cubic-bezier(0.2, 0, 0, 1), opacity 120ms ease",
          },
          navbar: {
            border: "none",
            backgroundColor: "transparent",
            transition: "width 200ms cubic-bezier(0.2, 0, 0, 1)",
          },
          header: {
            border: "none",
            backgroundColor: "var(--wl-ink-900)",
          },
        }}
      >
        <Head title={title} />

        <FlashNotification />

        {!isMobile && <Notifications />}

        {isMobile ? (
          <>
            <AppShell.Header>
              <NavBarNested mobileHeader />
            </AppShell.Header>

            <Drawer
              opened={mobileOpened}
              onClose={closeMobile}
              size={260}
              padding={0}
              withCloseButton={false}
              overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
              styles={{
                content: {
                  backgroundColor: "var(--wl-ink-900)",
                  borderRadius: 0,
                },
                body: {
                  height: "100%",
                  padding: 0,
                },
              }}
            >
              <NavBarNested forceExpanded />
            </Drawer>
          </>
        ) : (
          <AppShell.Navbar>
            <NavBarNested />
          </AppShell.Navbar>
        )}

        <AppShell.Main
          style={{
            opacity: navigating ? 0.65 : 1,
          }}
        >
          <div style={{ maxWidth: 1440, margin: "0 auto" }}>{children}</div>
        </AppShell.Main>
      </AppShell>
    );
  }

  return (
    <AppShell
      navbar={{ width: 300, breakpoint: "sm", collapsed: { mobile: false } }}
      padding="4rem"
    >
      <Head title={title} />

      <FlashNotification />

      <Notifications />

      <AppShell.Navbar>
        <NavBarNested></NavBarNested>
      </AppShell.Navbar>

      <AppShell.Main
        style={{
          opacity: navigating ? 0.65 : 1,
          transition: "opacity 120ms ease",
        }}
      >
        {children}
      </AppShell.Main>
    </AppShell>
  );
}
