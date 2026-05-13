import { r as reactExports, W as jsxRuntimeExports } from "./server-B4tYR2i0.js";
import { u as useNavigate, a as useAuth, L as Link, t as toast, s as supabase } from "./router-CHH3EHLw.js";
import { A as AuthShell, o as objectType, s as stringType } from "./AuthShell-eA5wBYYb.js";
import { I as Input } from "./input-B0iBLtlF.js";
import { L as Label } from "./label-8hceVvLD.js";
import { B as Button } from "./button-DahnRpZR.js";
import { L as LoaderCircle } from "./loader-circle-MmwBZIUn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./sun-DgOKdQX-.js";
import "./message-circle-CgIjghQi.js";
const schema = objectType({
  email: stringType().trim().email("Invalid email").max(255),
  password: stringType().min(6, "Min 6 characters").max(72)
});
function LoginPage() {
  const navigate = useNavigate();
  const {
    user,
    loading
  } = useAuth();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [submitting, setSubmitting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!loading && user) navigate({
      to: "/app"
    });
  }, [user, loading, navigate]);
  const onSubmit = async (e) => {
    e.preventDefault();
    const parsed = schema.safeParse({
      email,
      password
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    const {
      error
    } = await supabase.auth.signInWithPassword(parsed.data);
    setSubmitting(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Welcome back!");
    navigate({
      to: "/app"
    });
  };
  const onForgot = async () => {
    if (!email) return toast.error("Enter your email first");
    const {
      error
    } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    });
    if (error) toast.error(error.message);
    else toast.success("Reset link sent — check your email");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthShell, { title: "Welcome back", subtitle: "Log in to continue chatting", footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "No account? ",
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/signup", className: "text-primary font-medium hover:underline", children: "Create one" })
  ] }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "email", type: "email", autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "you@example.com", className: "mt-1.5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", children: "Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onForgot, className: "text-xs text-muted-foreground hover:text-primary", children: "Forgot?" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "password", type: "password", autoComplete: "current-password", value: password, onChange: (e) => setPassword(e.target.value), className: "mt-1.5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", disabled: submitting, className: "w-full gradient-primary text-primary-foreground border-0 shadow-glow hover:opacity-90", children: [
      submitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
      " Log in"
    ] })
  ] }) });
}
export {
  LoginPage as component
};
