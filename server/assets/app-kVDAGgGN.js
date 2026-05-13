import { r as reactExports, W as jsxRuntimeExports } from "./server-B4tYR2i0.js";
import { a as useAuth, s as supabase, L as Link } from "./router-CHH3EHLw.js";
import { A as Avatar, b as AvatarImage, c as AvatarFallback } from "./avatar-ChTvejYi.js";
import { S as Skeleton } from "./skeleton-jDtzBeBc.js";
import { i as initials, a as isOnline, r as relativeTime } from "./profile-utils-X1bNo8Fx.js";
import { B as Button } from "./button-DahnRpZR.js";
import { U as Users } from "./users-lFyzgAdM.js";
import { S as Sparkles } from "./sparkles-CEG-jnXR.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function ChatsHome() {
  const {
    user
  } = useAuth();
  const [rows, setRows] = reactExports.useState(null);
  const load = async () => {
    if (!user) return;
    const {
      data: convs
    } = await supabase.from("conversations").select("id, user1_id, user2_id, last_message_at").or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`).order("last_message_at", {
      ascending: false
    });
    if (!convs) {
      setRows([]);
      return;
    }
    const otherIds = convs.map((c) => c.user1_id === user.id ? c.user2_id : c.user1_id);
    const {
      data: profiles
    } = await supabase.from("profiles").select("id, username, display_name, avatar_url, last_seen").in("id", otherIds.length ? otherIds : ["00000000-0000-0000-0000-000000000000"]);
    const out = [];
    for (const c of convs) {
      const otherId = c.user1_id === user.id ? c.user2_id : c.user1_id;
      const other = profiles?.find((p) => p.id === otherId) ?? null;
      const {
        data: lastMsg
      } = await supabase.from("messages").select("content, image_url, sender_id").eq("conversation_id", c.id).order("created_at", {
        ascending: false
      }).limit(1).maybeSingle();
      const {
        count: unread
      } = await supabase.from("messages").select("id", {
        count: "exact",
        head: true
      }).eq("conversation_id", c.id).neq("sender_id", user.id).is("read_at", null);
      const preview = lastMsg ? lastMsg.image_url ? "📷 Photo" : lastMsg.content || "" : "Say hello!";
      out.push({
        ...c,
        other,
        preview,
        unread: unread ?? 0
      });
    }
    setRows(out);
  };
  reactExports.useEffect(() => {
    load();
    if (!user) return;
    const ch = supabase.channel(`chats-home-${user.id}`).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "messages"
    }, load).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "conversations"
    }, load).subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [user?.id]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Chats" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Your recent conversations" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/friends", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 mr-2" }),
        " Find friends"
      ] }) })
    ] }),
    rows === null ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Array.from({
      length: 4
    }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-2xl" }, i)) }) : rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass border rounded-2xl p-12 text-center animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 mx-auto rounded-2xl gradient-primary flex items-center justify-center shadow-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-8 h-8 text-primary-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 text-lg font-semibold", children: "No conversations yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Add a friend to start chatting in real time." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/friends", className: "inline-block mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "gradient-primary text-primary-foreground border-0 shadow-glow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 mr-2" }),
        " Add friends"
      ] }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: rows.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/chat/$conversationId", params: {
      conversationId: r.id
    }, className: "flex items-center gap-3 p-3 rounded-2xl glass border hover:shadow-glow hover:-translate-y-0.5 transition-all", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-12 h-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: r.other?.avatar_url ?? void 0 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "gradient-primary text-primary-foreground", children: initials(r.other?.username) })
        ] }),
        isOnline(r.other?.last_seen) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 ring-2 ring-background" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold truncate", children: r.other?.display_name ?? r.other?.username }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: relativeTime(r.last_message_at) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: r.preview })
      ] }),
      r.unread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full text-xs font-semibold gradient-primary text-primary-foreground", children: r.unread })
    ] }) }, r.id)) })
  ] }) });
}
export {
  ChatsHome as component
};
