import { Button } from "@mantine/core";

export default function ActionButton({ children, ...props }) {
  return (
    <Button size="sm" h={40} px={22} radius="xl" type="submit" {...props}>
      {children}
    </Button>
  );
}
