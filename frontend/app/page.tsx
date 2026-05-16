"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Pagination,
  Skeleton,
  Stack,
  Typography
} from "@mui/material";
import Link from "next/link";
import { fetchNotifications } from "../services/api";
import { NotificationCard } from "../components/NotificationCard";
import type { NotificationItem } from "../types/notification";

const PAGE_SIZE = 10;

const HomePage = () => {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [pagination, setPagination] = useState<{
    limit: number;
    page: number;
    total: number;
  } | null>(null);
  const [page, setPage] = useState(1);
  const [type, setType] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchNotifications({ limit: PAGE_SIZE, page, notification_type: type })
      .then((data) => {
        setItems(data.items);
        setPagination(data.pagination);
      })
      .catch(() => {
        setItems([]);
        setPagination(null);
        setError("Unable to load notifications right now.");
      })
      .finally(() => setLoading(false));
  }, [page, type]);

  const totalPages = useMemo(() => {
    if (!pagination?.total) return 1;
    return Math.max(1, Math.ceil(pagination.total / PAGE_SIZE));
  }, [pagination]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 8 } }}>
      <Stack spacing={4}>
        <Stack spacing={2}>
          <Typography variant="h3">Campus Notifications</Typography>
          <Typography variant="body1" color="text.secondary" maxWidth={520}>
            Live campus updates, sorted by type, with a focus on clarity and
            speed. Use filters to focus on what matters most.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              component={Link}
              href="/priority"
              variant="contained"
              color="primary"
            >
              View Priority Feed
            </Button>
            <Button
              variant="outlined"
              color="primary"
              onClick={() => setType(null)}
            >
              Clear Filters
            </Button>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={1} flexWrap="wrap">
          {"Event,Result,Placement".split(",").map((label) => (
            <Chip
              key={label}
              label={label}
              onClick={() => setType(label === type ? null : label)}
              color={label === type ? "primary" : "default"}
              variant={label === type ? "filled" : "outlined"}
              sx={{ textTransform: "uppercase", letterSpacing: 0.6 }}
            />
          ))}
        </Stack>

        {error && <Alert severity="error">{error}</Alert>}

        <Stack spacing={2}>
          {loading &&
            Array.from({ length: 4 }).map((_, index) => (
              <Skeleton
                key={`skeleton-${index}`}
                variant="rounded"
                height={140}
                animation="wave"
              />
            ))}

          {!loading && items.length === 0 && (
            <Box
              sx={{
                border: "1px dashed rgba(27, 26, 23, 0.2)",
                borderRadius: 4,
                p: 4,
                textAlign: "center"
              }}
            >
              <Typography variant="h6">No notifications yet</Typography>
              <Typography variant="body2" color="text.secondary">
                Try another filter or check back soon.
              </Typography>
            </Box>
          )}

          {!loading &&
            items.map((item) => (
              <NotificationCard key={item.id} item={item} />
            ))}
        </Stack>

        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, value) => setPage(value)}
        />
      </Stack>
    </Container>
  );
};

export default HomePage;
