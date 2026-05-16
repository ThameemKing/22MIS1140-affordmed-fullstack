import { Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import type { NotificationItem } from "../types/notification";

const typeColor = (type: NotificationItem["type"]) => {
  if (type === "Placement") return "success";
  if (type === "Result") return "info";
  return "warning";
};

export const NotificationCard = ({ item }: { item: NotificationItem }) => {
  return (
    <Card variant="outlined">
      <CardContent>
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
            {new Date(item.createdAt).toLocaleString()}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};
