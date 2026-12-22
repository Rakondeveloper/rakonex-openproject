import { Box } from "@mantine/core";

export default function Logo({ height = 42, variant = "full", style, ...props }) {
  const src = variant === "icon" ? "/images/rakonex-icon.png" : "/images/rakonex-logo.png";

  return (
    <Box
      component="img"
      src={src}
      alt="Rakonex Infotech"
      style={{
        height,
        width: "auto",
        maxWidth: "100%",
        objectFit: "contain",
        display: "block",
        ...style,
      }}
      {...props}
    />
  );
}
