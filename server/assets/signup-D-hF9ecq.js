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
  username: stringType().trim().min(3, "Min 3 chars").max(24).regex(/^[a-zA-Z0-9_]+$/, "Letters, numbers, underscore only"),
  email: stringType().trim().email("Invalid email").max(255),
  password: stringType().min(6, "Min 6 characters").max(72)
});
function SignupPage() {
  const navigate = useNavigate();
  const {
    user,
    loading
  } = useAuth();
  const [username, setUsername] = reactExports.useState("");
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
      username,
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
    } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/app`,
        data: {
          username: parsed.data.username,
          display_name: parsed.data.username
        }
      }
    });
    setSubmitting(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Account created!");
    navigate({
      to: "/app"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthShell, { title: "Create your account", subtitle: "Join Pulse and start chatting", footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "Already have one? ",
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", className: "text-primary font-medium hover:underline", children: "Log in" })
  ] }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "username", children: "Username" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "username", value: username, onChange: (e) => setUsername(e.target.value), placeholder: "coolname", className: "mt-1.5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "email", type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "you@example.com", className: "mt-1.5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", children: "Password" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "password", type: "password", value: password, onChange: (e) => setPassword(e.target.value), className: "mt-1.5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", disabled: submitting, className: "w-full gradient-primary text-primary-foreground border-0 shadow-glow hover:opacity-90", children: [
      submitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
      " Create account"
    ] })
  ] }) });
}
export {
  SignupPage as component
};
