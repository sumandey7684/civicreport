import { useState, useEffect } from "react";
import { Bell, X, Check, Clock, AlertTriangle, CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  status: "unread" | "read";
  type: "info" | "warning" | "success" | "error";
}

// Dummy notification data
const dummyNotifications: Notification[] = [
  {
    id: "1",
    title: "New Issue Reported in Ward 5",
    description: "Road damage reported by Citizen John Smith on MG Road",
    timestamp: "2 hours ago",
    status: "unread",
    type: "warning"
  },
  {
    id: "2",
    title: "Issue Resolved - Street Light",
    description: "Street light repair completed on Park Avenue, Ward 3",
    timestamp: "4 hours ago",
    status: "unread",
    type: "success"
  },
  {
    id: "3",
    title: "Maintenance Scheduled",
    description: "Water supply maintenance scheduled for Ward 7 tomorrow",
    timestamp: "6 hours ago",
    status: "read",
    type: "info"
  },
  {
    id: "4",
    title: "Emergency Alert",
    description: "Traffic diversion on Highway due to construction work",
    timestamp: "1 day ago",
    status: "read",
    type: "error"
  },
  {
    id: "5",
    title: "Community Event",
    description: "Town hall meeting scheduled for next week",
    timestamp: "2 days ago",
    status: "read",
    type: "info"
  }
];

export const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(dummyNotifications);
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const unreadCount = notifications.filter((n) => n.status === "unread").length;

  useEffect(() => {
    if (!isOpen && !showAll) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showAll) {
          setShowAll(false);
        } else {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, showAll]);

  const toggleNotification = () => setIsOpen((prev) => !prev);

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: "read" } : n))
    );
  };

  const markAsUnread = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: "unread" } : n))
    );
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "warning":
        return (
          <AlertTriangle
            className="h-4 w-4 text-amber-600 dark:text-amber-400"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        );
      case "success":
        return (
          <CheckCircle
            className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        );
      case "error":
        return (
          <AlertTriangle
            className="h-4 w-4 text-destructive"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        );
      default:
        return (
          <Info
            className="h-4 w-4 text-primary"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        );
    }
  };

  const renderNotificationItem = (notification: Notification) => {
    const isUnread = notification.status === "unread";
    return (
      <div
        key={notification.id}
        className={cn(
          "group rounded-xl border p-3 transition-colors duration-150 motion-reduce:transition-none",
          isUnread
            ? "border-primary/20 bg-primary/[0.06] dark:border-primary/25 dark:bg-primary/[0.12]"
            : "border-transparent bg-transparent hover:bg-foreground/[0.04]"
        )}
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 shrink-0">{getTypeIcon(notification.type)}</div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center justify-between gap-2">
              <h4
                className={cn(
                  "truncate text-sm font-medium",
                  isUnread ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {notification.title}
              </h4>
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6 shrink-0 rounded-full text-muted-foreground opacity-60 transition-[opacity,background-color,color] duration-150 hover:bg-foreground/[0.08] hover:text-foreground group-hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none"
                aria-label={isUnread ? "Mark as read" : "Mark as unread"}
                title={isUnread ? "Mark as read" : "Mark as unread"}
                onClick={(e) => {
                  e.stopPropagation();
                  isUnread
                    ? markAsRead(notification.id)
                    : markAsUnread(notification.id);
                }}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </div>
            <p className="mb-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {notification.description}
            </p>
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground/80">
              <Clock className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              <span>{notification.timestamp}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      <Button
        size="icon"
        variant="ghost"
        className="relative h-8 w-8 rounded-full text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-foreground/[0.06] hover:text-foreground active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100"
        onClick={toggleNotification}
        aria-label={
          unreadCount > 0
            ? `Notifications (${unreadCount} unread)`
            : "Notifications"
        }
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title="Notifications"
      >
        <Bell className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium leading-none text-destructive-foreground tabular-nums ring-2 ring-background"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Click-outside backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown panel */}
            <motion.div
              role="dialog"
              aria-label="Notifications"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.14, ease: "easeOut" }}
              className="absolute right-0 z-50 mt-2.5 w-80 max-w-[calc(100vw-2rem)]"
            >
              <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white/[0.92] shadow-[0_12px_32px_-10px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md dark:border-white/[0.11] dark:bg-[#0a0a0a]/[0.92] dark:shadow-[0_14px_36px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)]">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3 dark:border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-foreground">
                      Notifications
                    </h3>
                    {unreadCount > 0 && (
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setIsOpen(false)}
                    className="h-7 w-7 rounded-full text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground"
                    aria-label="Close notifications"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Button>
                </div>

                {/* Notifications List */}
                <ScrollArea className="max-h-80">
                  <div className="p-2">
                    {notifications.length === 0 ? (
                      <div className="py-8 text-center text-muted-foreground">
                        <Bell
                          className="mx-auto mb-3 h-8 w-8 opacity-40"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <p className="text-sm">No notifications yet</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        {notifications.map(renderNotificationItem)}
                      </div>
                    )}
                  </div>
                </ScrollArea>

                {/* Footer */}
                <div className="border-t border-black/[0.06] p-2 dark:border-white/[0.08]">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-full rounded-lg text-xs font-medium text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground"
                    onClick={() => {
                      setIsOpen(false);
                      setShowAll(true);
                    }}
                  >
                    View all notifications
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Full notifications modal */}
      <AnimatePresence>
        {showAll && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="All notifications"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
            onClick={() => setShowAll(false)}
          >
            <div
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-black/[0.08] bg-white/95 shadow-[0_16px_44px_-12px_rgba(0,0,0,0.2)] backdrop-blur-md dark:border-white/[0.11] dark:bg-[#0a0a0a]/95 dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3.5 dark:border-white/[0.08]">
                <h3 className="text-sm font-medium text-foreground">
                  All notifications
                </h3>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setShowAll(false)}
                  className="h-7 w-7 rounded-full text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground"
                  aria-label="Close all notifications"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </Button>
              </div>
              <ScrollArea className="max-h-[70vh]">
                <div className="space-y-1 p-3">
                  {notifications.length === 0 ? (
                    <div className="py-8 text-center text-muted-foreground">
                      <Bell
                        className="mx-auto mb-3 h-8 w-8 opacity-40"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <p className="text-sm">No notifications yet</p>
                    </div>
                  ) : (
                    notifications.map(renderNotificationItem)
                  )}
                </div>
              </ScrollArea>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};