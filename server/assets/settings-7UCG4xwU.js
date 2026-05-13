import { W as jsxRuntimeExports } from "./server-B4tYR2i0.js";
import { b as useTheme, a as useAuth, u as useNavigate } from "./router-CHH3EHLw.js";
import { B as Button } from "./button-DahnRpZR.js";
import { S as Sun, M as Moon } from "./sun-DgOKdQX-.js";
import { L as LogOut } from "./log-out-Bnu0xikU.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function SettingsPage() {
  const {
    theme,
    setTheme
  } = useTheme();
  const {
    signOut,
    user
  } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => {
    await signOut();
    navigate({
      to: "/"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Settings" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Customize your experience." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 glass border rounded-2xl p-6 animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold", children: "Appearance" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Pick a theme that suits your eyes." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTheme("light"), className: `p-4 rounded-xl border-2 text-left transition-all ${theme === "light" ? "border-primary shadow-glow" : "border-border hover:border-primary/50"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sun, { className: "w-5 h-5 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Light" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Crisp & clean" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTheme("dark"), className: `p-4 rounded-xl border-2 text-left transition-all ${theme === "dark" ? "border-primary shadow-glow" : "border-border hover:border-primary/50"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Moon, { className: "w-5 h-5 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Dark" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Easy on the eyes" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 glass border rounded-2xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold", children: "Account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
        "Signed in as ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: user?.email })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", className: "mt-4", onClick: handleLogout, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4 mr-2" }),
        " Log out"
      ] })
    ] })
  ] }) });
}
export {
  SettingsPage as component
};
