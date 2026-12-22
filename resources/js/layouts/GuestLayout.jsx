import FlashNotification from "@/components/FlashNotification";
import Logo from "@/components/Logo";
import { Head } from "@inertiajs/react";
import { Center, Container } from "@mantine/core";

export default function GuestLayout({ title, children }) {
  return (
    <>
      <Head title={title} />

      <FlashNotification />

      <Container size={440} my={60}>
        <Center mb="xl">
          <Logo height={58} />
        </Center>
        {children}
      </Container>
    </>
  );
}
