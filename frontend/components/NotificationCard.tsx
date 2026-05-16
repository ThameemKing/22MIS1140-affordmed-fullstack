import { Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import type { NotificationItem } from "../types/notification";

const typeColor = (type: NotificationItem["type"]) => {
  if (type === "Placement") return "success";
  if (type === "Result") return "info";
  return "warning";
};

const formatTimestamp = (value: string) => {
  const date = new Date(value);
  return date.toLocaleString(undefined, {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short"
  });
};

export const NotificationCard = ({ item }: { item: NotificationItem }) => {
  return (
    <Card
      variant="outlined"
      sx={{
        borderColor: "rgba(27, 26, 23, 0.08)",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 6,
          background: item.type === "Placement" ? "#2f855a" :
            item.type === "Result" ? "#2b6cb0" : "#c05621"
        }}
      />
      <CardContent sx={{ pl: 3 }}>
        <Stack spacing={1}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip size="small" label={item.type} color={typeColor(item.type)} />
            {!item.isRead && <Chip size="small" label="Unread" />}
          </Stack>
          <Typography variant="h6">{item.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {item.message}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {formatTimestamp(item.createdAt)}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};
