import { useCallback, useEffect, useState } from "react";
import { Mail, MailOpen, Trash2, AlertTriangle, RefreshCw } from "lucide-react";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import LoadingSpinner from "../../components/ui/LoadingSpinner";
import EmptyState from "../../components/ui/EmptyState";
import { fetchAllMessages, setMessageReadStatus, deleteMessage } from "../../services/contactApi";
import { useToast } from "../../context/ToastContext";
import { classNames } from "../../utils/format";

export default function AdminMessages() {
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);
  const { showToast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setMessages(await fetchAllMessages());
    } catch (err) {
      setError(err.message || "Failed to load messages");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openMessage = async (msg) => {
    setActive(msg);
    if (!msg.is_read) {
      setMessages((list) => list.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m)));
      try {
        await setMessageReadStatus(msg.id, true);
      } catch {
        // non-critical — leave optimistic state as-is
      }
    }
  };

  const toggleRead = async (msg, e) => {
    e.stopPropagation();
    const nextRead = !msg.is_read;
    setMessages((list) => list.map((m) => (m.id === msg.id ? { ...m, is_read: nextRead } : m)));
    try {
      await setMessageReadStatus(msg.id, nextRead);
    } catch (err) {
      showToast(err.message || "Failed to update message", "warning");
      load();
    }
  };

  const handleDelete = async (msg, e) => {
    e?.stopPropagation();
    if (!window.confirm(`Delete the message from ${msg.name}?`)) return;
    try {
      await deleteMessage(msg.id);
      setMessages((list) => list.filter((m) => m.id !== msg.id));
      if (active?.id === msg.id) setActive(null);
      showToast("Message deleted", "info");
    } catch (err) {
      showToast(err.message || "Failed to delete message", "warning");
    }
  };

  if (loading) return <LoadingSpinner label="Loading messages..." />;

  if (error) {
    return (
      <div className="card-surface flex flex-col items-center gap-3 p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
          <AlertTriangle size={22} />
        </span>
        <h3 className="font-semibold text-ink dark:text-white">Couldn't load messages</h3>
        <p className="max-w-sm text-sm text-slate">{error}</p>
        <Button icon={RefreshCw} onClick={load} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <EmptyState
        icon={Mail}
        title="No messages yet"
        description="Submissions from the storefront's Contact page will show up here."
      />
    );
  }

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div>
      <p className="mb-5 text-sm text-slate">
        {messages.length} messages {unreadCount > 0 && `· ${unreadCount} unread`}
      </p>

      <div className="card-surface divide-y divide-slate-200 dark:divide-slate-800">
        {messages.map((msg) => (
          <button
            key={msg.id}
            onClick={() => openMessage(msg)}
            className={classNames(
              "flex w-full items-start gap-4 px-4 py-4 text-left transition-colors hover:bg-blue/5",
              !msg.is_read && "bg-blue/[0.03]"
            )}
          >
            <span
              className={classNames(
                "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                !msg.is_read ? "bg-blue" : "bg-transparent"
              )}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className={classNames("text-sm", !msg.is_read ? "font-semibold text-ink dark:text-white" : "font-medium text-ink dark:text-white")}>
                  {msg.name}
                </p>
                <span className="text-xs text-slate">{msg.email}</span>
                {!msg.is_read && <Badge variant="blue">New</Badge>}
              </div>
              <p className="mt-1 truncate text-sm text-slate">{msg.subject || "(No subject)"}</p>
              <p className="mt-1 line-clamp-1 text-xs text-slate">{msg.message}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <span className="text-xs text-slate">{new Date(msg.created_at).toLocaleDateString()}</span>
              <div className="flex gap-1">
                <span
                  onClick={(e) => toggleRead(msg, e)}
                  role="button"
                  tabIndex={0}
                  aria-label={msg.is_read ? "Mark as unread" : "Mark as read"}
                  className="rounded-lg p-1.5 text-slate hover:bg-blue/10 hover:text-blue"
                >
                  {msg.is_read ? <Mail size={14} /> : <MailOpen size={14} />}
                </span>
                <span
                  onClick={(e) => handleDelete(msg, e)}
                  role="button"
                  tabIndex={0}
                  aria-label="Delete message"
                  className="rounded-lg p-1.5 text-slate hover:bg-red-500/10 hover:text-red-500"
                >
                  <Trash2 size={14} />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Modal isOpen={!!active} onClose={() => setActive(null)} title={active?.subject || "Message"} maxWidth="max-w-lg">
        {active && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-ink dark:text-white">{active.name}</p>
                <p className="text-sm text-slate">{active.email}</p>
              </div>
              <span className="text-xs text-slate">{new Date(active.created_at).toLocaleString()}</span>
            </div>
            <p className="whitespace-pre-wrap rounded-lg bg-mist dark:bg-slate-800 p-4 text-sm text-ink dark:text-white">
              {active.message}
            </p>
            <div className="flex gap-3">
              <Button variant="outline" icon={active.is_read ? Mail : MailOpen} onClick={(e) => toggleRead(active, e)}>
                Mark as {active.is_read ? "Unread" : "Read"}
              </Button>
              <Button variant="danger" icon={Trash2} onClick={() => handleDelete(active)}>
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
