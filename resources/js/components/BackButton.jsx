import { redirectTo } from "@/utils/route";
import { Button } from "@mantine/core";
import { IconChevronLeft } from "@tabler/icons-react";

export default function BackButton({ route }) {
  return (
    <Button
      leftSection={<IconChevronLeft size={15} stroke={1.7} />}
      radius="xl"
      variant="default"
      size="sm"
      h={40}
      px={18}
      onClick={() => redirectTo(route)}
    >
      Back
    </Button>
  );
}
