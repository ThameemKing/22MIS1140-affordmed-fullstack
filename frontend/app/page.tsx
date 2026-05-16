"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Chip,
  Container,
  Pagination,
  Stack,
  Typography
} from "@mui/material";
import { fetchNotifications } from "../services/api";
import { NotificationCard } from "../components/NotificationCard";
import type { NotificationItem } from "../types/notification";

const PAGE_SIZE = 10;

const HomePage = () => {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [page, setPage] = useState(1);
  const [type, setType] = useState<string | null>(null);

  useEffect(() => {
    fetchNotifications({ limit: PAGE_SIZE, page, notification_type: type })
      .then((data) => setItems(data))
      .catch(() => setItems([]));
  }, [page, type]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Campus Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Latest announcements and updates
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} flexWrap="wrap">
          {"Event,Result,Placement".split(",").map((label) => (
            <Chip
              key={label}
              label={label}
              onClick={() => setType(label === type ? null : label)}
              color={label === type ? "primary" : "default"}
            />
          ))}
        </Stack>

        <Stack spacing={2}>
          {items.map((item) => (
            <NotificationCard key={item.id} item={item} />
          ))}
        </Stack>

        <Pagination
          count={10}
          page={page}
          onChange={(_, value) => setPage(value)}
        />
      </Stack>
    </Container>
  );
};

export default HomePage;
