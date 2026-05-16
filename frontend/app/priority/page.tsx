"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Container,
  Stack,
  Typography
} from "@mui/material";
import Link from "next/link";
import { fetchNotifications } from "../../services/api";
import { NotificationCard } from "../../components/NotificationCard";
import type { NotificationItem } from "../../types/notification";

const PAGE_SIZE = 50;

const typeWeight: Record<NotificationItem["type"], number> = {
  Placement: 1,
  Result: 2,
  Event: 3
};

const compare = (a: NotificationItem, b: NotificationItem) => {
  if (typeWeight[a.type] !== typeWeight[b.type]) {
    return typeWeight[a.type] - typeWeight[b.type];
  }
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
};

const PriorityPage = () => {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchNotifications({ limit: PAGE_SIZE, page: 1, notification_type: null })
      .then((data) => setItems(data.items))
      .catch(() => setError("Unable to load priority feed right now."))
      .finally(() => setLoading(false));
  }, []);

  const topItems = useMemo(() => {
    return [...items].sort(compare).slice(0, 10);
  }, [items]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Typography variant="h3">Priority Notifications</Typography>
          <Typography variant="body1" color="text.secondary">
            Top 10 notifications ranked by placement, results, and recency. This
            view mirrors the priority queue logic used in the backend.
          </Typography>
          <Typography
            component={Link}
            href="/"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            Back to all notifications
          </Typography>
        </Stack>

        {error && <Alert severity="error">{error}</Alert>}

        {loading && (
          <Box
            sx={{
              border: "1px dashed rgba(27, 26, 23, 0.2)",
              borderRadius: 4,
              p: 4,
              textAlign: "center"
            }}
          >
            <Typography variant="h6">Loading priority feed...</Typography>
          </Box>
        )}

        {!loading && topItems.length === 0 && (
          <Box
            sx={{
              border: "1px dashed rgba(27, 26, 23, 0.2)",
              borderRadius: 4,
              p: 4,
              textAlign: "center"
            }}
          >
            <Typography variant="h6">No priority notifications yet</Typography>
            <Typography variant="body2" color="text.secondary">
              Check again after new notifications arrive.
            </Typography>
          </Box>
        )}

        <Stack spacing={2}>
          {topItems.map((item) => (
            <NotificationCard key={item.id} item={item} />
          ))}
        </Stack>
      </Stack>
    </Container>
  );
};

export default PriorityPage;
