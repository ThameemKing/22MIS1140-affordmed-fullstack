import axios from "axios";
import type { NotificationItem } from "../types/notification";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL
});

type FetchParams = {
  limit: number;
  page: number;
  notification_type: string | null;
};

export const fetchNotifications = async (
  params: FetchParams
): Promise<NotificationItem[]> => {
  const response = await api.get("/notifications", {
    params: {
      limit: params.limit,
      page: params.page,
      notification_type: params.notification_type || undefined
    }
  });
  return response.data?.data || [];
};
