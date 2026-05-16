export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: "Event" | "Result" | "Placement";
  isRead: boolean;
  createdAt: string;
};
