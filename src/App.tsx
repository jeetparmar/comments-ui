import { useState, useEffect } from "react";
import "./App.css";
import {
  useCreateCommentMutation,
  useDeleteCommentMutation,
  useGetCommentsQuery,
  useUpdateCommentMutation,
} from "./api/commentsApi";
import {
  MessageSquare,
  Plus,
  Trash2,
  Edit2,
  Reply as ReplyIcon,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  Loader2,
  Calendar,
  Hash,
  Search,
  Sparkles,
  X,
  Send,
  Save
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PAGE_SIZE = 5;

const RANDOM_COMMENTS = [
  "This is a great point! I never thought about it that way. 🚀",
  "Could you elaborate more on the technical implementation?",
  "Love the design system here. Very clean and professional. ✨",
  "Interesting perspective, although I have some reservations.",
  "Thanks for sharing this, it helped me solve a similar issue! 🙏",
  "Agreed, the performance improvements are quite noticeable.",
  "Let's jump on a quick call to discuss this further if possible.",
  "Does this scale well for large-scale enterprise applications?",
  "The glassmorphism aesthetic is really growing on me! 🎨",
  "Who else is excited about the next release? 🥳"
];

type CommentItemProps = {
  comment: {
    id: string;
    text: string;
    postedAt: string;
    totalSubComments: number;
  };
  depth?: number;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onReply: (parentId: string) => void;
};

function CommentItem({
  comment,
  depth = 0,
  onEdit,
  onDelete,
  onReply,
}: CommentItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [localSearch, setLocalSearch] = useState("");
  const hasReplies = comment.totalSubComments > 0;
  const { data, isFetching } = useGetCommentsQuery(
    {
      page: 1,
      pageSize: PAGE_SIZE,
      parentId: comment.id,
      text: localSearch || undefined,
    },
    { skip: !expanded }
  );

  const replies = data?.comments ?? [];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="item"
    >
      <div className="item-header">
        <div className="avatar">
          {comment.text.charAt(0).toUpperCase()}
        </div>
        <div className="item-content">
          <div className="text">{comment.text}</div>
          <div className="posted">
            <Calendar size={11} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle', marginBottom: 2 }} />
            {new Date(comment.postedAt).toLocaleString()}
          </div>
        </div>
      </div>

      <div className="item-bottom">
        <div className="stat">
          <Hash size={13} /> ID: {comment.id.slice(0, 8)}...
        </div>
        <div className="stat">
          <MessageSquare size={13} /> {comment.totalSubComments}
        </div>

        <div className="actions">
          {hasReplies && (
            <button
              type="button"
              className="btn-icon"
              onClick={() => setExpanded((v) => !v)}
              title={expanded ? "Hide replies" : "View replies"}
            >
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          )}
          <button
            type="button"
            className="btn-icon"
            onClick={() => onReply(comment.id)}
            title="Reply"
          >
            <ReplyIcon size={16} />
          </button>
          <button
            type="button"
            className="btn-icon"
            onClick={() => onEdit(comment.id, comment.text)}
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button
            type="button"
            className="btn-icon danger"
            onClick={() => onDelete(comment.id)}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="reply-list"
          >
            <div className="mini-search">
              <Search size={12} />
              <input
                placeholder="Search replies..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
              {localSearch && (
                <button
                  className="btn-clear"
                  onClick={() => setLocalSearch("")}
                  title="Clear search"
                >
                  <X size={10} />
                </button>
              )}
            </div>
            {isFetching && (
              <div className="status" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '13px' }}>
                <Loader2 className="animate-spin" size={14} /> Loading replies...
              </div>
            )}
            {!isFetching && replies.length === 0 && (
              <div className="empty" style={{ fontSize: '13px' }}>No replies yet.</div>
            )}
            {replies.map((reply) => (
              <CommentItem
                key={reply.id}
                comment={reply}
                depth={depth + 1}
                onEdit={onEdit}
                onDelete={onDelete}
                onReply={onReply}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function App() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [createText, setCreateText] = useState("");
  const [createParentId, setCreateParentId] = useState("");
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState("");
  const [editText, setEditText] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  const { data, isLoading, isError, error, isFetching } = useGetCommentsQuery({
    page,
    pageSize: PAGE_SIZE,
    text: searchTerm || undefined,
  });
  const [createComment, { isLoading: isCreating }] =
    useCreateCommentMutation();
  const [updateComment, { isLoading: isUpdating }] =
    useUpdateCommentMutation();
  const [deleteComment, { isLoading: isDeleting }] =
    useDeleteCommentMutation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (lastAction) {
      const timer = setTimeout(() => setLastAction(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [lastAction]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  const handleMagicFill = (setter: (v: string) => void) => {
    const random = RANDOM_COMMENTS[Math.floor(Math.random() * RANDOM_COMMENTS.length)];
    setter(random);
  };

  return (
    <div className="app">
      <header className="hero">
        <div>
          <div className="eyebrow">Interactive</div>
          <h1>Community</h1>
        </div>
        <div className="meta-container">
          {data?.totalComments !== undefined && data.totalComments > 0 && (
            <div className="meta">
              <span style={{ verticalAlign: 'middle' }}>Total - {data.totalComments} Comments</span>
            </div>
          )}
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            title="Toggle theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </header>

      <section className="panel">
        <div className="panel-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h2>Activity</h2>
            {(data?.totalComments ?? 0) > 0 && (
              <button
                type="button"
                className="primary"
                style={{ padding: '4px 12px', height: '32px' }}
                onClick={() => {
                  setCreateParentId("");
                  setCreateText("");
                  setCreateOpen(true);
                }}
              >
                <Plus size={14} />
                <span>New</span>
              </button>
            )}
          </div>
          {(data?.totalComments ?? 0) > 0 && (
            <div className="filters">
              <div className="field">
                <input
                  placeholder="Search comments..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPage(1);
                  }}
                />
                {searchTerm && (
                  <button
                    className="btn-clear"
                    onClick={() => {
                      setSearchTerm("");
                      setPage(1);
                    }}
                    title="Clear search"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {isLoading && (
          <div className="status" style={{ display: 'flex', justifyContent: 'center', padding: '24px' }}>
            <Loader2 className="animate-spin" size={24} color="var(--accent-primary)" />
          </div>
        )}

        {isError && (
          <div className="status error" style={{ fontSize: '13px' }}>
            Failed to load comments: {String(error)}
          </div>
        )}

        {!isLoading && !isError && (
          <motion.div layout className="list">
            {data?.comments?.length ? (
              data.comments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  onEdit={(id, text) => {
                    setEditId(id);
                    setEditText(text);
                    setEditOpen(true);
                  }}
                  onDelete={(id) => {
                    setDeleteTargetId(id);
                    setDeleteOpen(true);
                  }}
                  onReply={(parentId) => {
                    setCreateParentId(parentId);
                    setCreateText("");
                    setCreateOpen(true);
                  }}
                />
              ))
            ) : (
              <div className="empty-state" style={{ padding: '32px 16px' }}>
                <MessageSquare size={48} opacity={0.2} />
                <p style={{ fontSize: '15px' }}>No discussions found.</p>
                <button
                  className="btn-ghost"
                  style={{ padding: '6px 16px', fontSize: '13px' }}
                  onClick={() => {
                    setCreateParentId("");
                    setCreateText("");
                    setCreateOpen(true);
                  }}
                >
                  Start one
                </button>
              </div>
            )}
          </motion.div>
        )}

        {(data?.totalComments ?? 0) > PAGE_SIZE && (
          <div className="pager" style={{ marginTop: '20px', gap: '8px' }}>
            <button
              type="button"
              style={{ padding: '6px 14px', fontSize: '13px' }}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1 || isFetching}
            >
              Prev
            </button>
            <span style={{ fontWeight: 600, fontSize: '14px' }}>{page}</span>
            <button
              type="button"
              style={{ padding: '6px 14px', fontSize: '13px' }}
              onClick={() => setPage((p) => p + 1)}
              disabled={isFetching || !data?.comments?.length || (data.comments.length < PAGE_SIZE)}
            >
              Next
            </button>
          </div>
        )}
      </section>

      <AnimatePresence>
        {lastAction && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="toast"
            style={{ padding: '8px 16px', fontSize: '13px' }}
          >
            {lastAction}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editOpen && (
          <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setEditOpen(false)}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="modal"
            >
              <div className="modal-header">
                <h3>Edit Post</h3>
                <button className="btn-magic" onClick={() => handleMagicFill(setEditText)}>
                  <Sparkles size={14} /> <span>Magic</span>
                </button>
              </div>
              <div className="form-group">
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>ID: {editId.slice(0, 16)}...</div>
                <textarea
                  placeholder="Share your thoughts..."
                  rows={3}
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button className="btn-ghost" style={{ padding: '8px 16px', fontSize: '14px' }} onClick={() => setEditOpen(false)}>
                  Cancel
                </button>
                <button
                  className="primary"
                  style={{ padding: '8px 16px', fontSize: '14px' }}
                  disabled={!editText.trim() || isUpdating}
                  onClick={async () => {
                    try {
                      await updateComment({
                        id: editId,
                        text: editText.trim(),
                      }).unwrap();
                      setLastAction(`Updated`);
                      setEditOpen(false);
                    } catch (err) {
                      setLastAction(`Failed`);
                    }
                  }}
                >
                  {isUpdating ? <Loader2 className="animate-spin" size={16} /> : (
                    <>
                      <Save size={16} />
                      <span>Save</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {deleteOpen && (
          <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setDeleteOpen(false)}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="modal"
            >
              <h3>Delete?</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '14px' }}>
                This action cannot be undone.
              </p>
              <div className="modal-actions">
                <button className="btn-ghost" style={{ padding: '8px 16px', fontSize: '14px' }} onClick={() => setDeleteOpen(false)}>
                  Cancel
                </button>
                <button
                  className="primary"
                  style={{ background: 'var(--danger)', boxShadow: 'none', padding: '8px 16px', fontSize: '14px' }}
                  disabled={!deleteTargetId || isDeleting}
                  onClick={async () => {
                    try {
                      await deleteComment({ id: deleteTargetId }).unwrap();
                      setLastAction(`Deleted`);
                      setDeleteOpen(false);
                    } catch (err) {
                      setLastAction(`Failed`);
                    }
                  }}
                >
                  {isDeleting ? <Loader2 className="animate-spin" size={16} /> : (
                    <>
                      <Trash2 size={16} />
                      <span>Delete</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {createOpen && (
          <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setCreateOpen(false)}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="modal"
            >
              <div className="modal-header">
                <h3>{createParentId ? "Reply" : "New Post"}</h3>
                <button className="btn-magic" onClick={() => handleMagicFill(setCreateText)}>
                  <Sparkles size={14} /> <span>Magic</span>
                </button>
              </div>
              <div className="form-group">
                {createParentId && (
                  <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                    To: {createParentId.slice(0, 8)}...
                  </div>
                )}
                <textarea
                  placeholder="What's on your mind?..."
                  rows={3}
                  value={createText}
                  onChange={(e) => setCreateText(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="modal-actions">
                <button className="btn-ghost" style={{ padding: '8px 16px', fontSize: '14px' }} onClick={() => setCreateOpen(false)}>
                  Cancel
                </button>
                <button
                  className="primary"
                  style={{ padding: '8px 16px', fontSize: '14px' }}
                  disabled={!createText.trim() || isCreating}
                  onClick={async () => {
                    try {
                      await createComment({
                        text: createText.trim(),
                        parentId: createParentId.trim() || undefined,
                      }).unwrap();
                      setLastAction(createParentId ? "Replied" : "Posted");
                      setCreateOpen(false);
                      setCreateText("");
                    } catch (err) {
                      setLastAction(`Failed`);
                    }
                  }}
                >
                  {isCreating ? <Loader2 className="animate-spin" size={16} /> : (
                    <>
                      <Send size={16} />
                      <span>{createParentId ? "Reply" : "Post"}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
