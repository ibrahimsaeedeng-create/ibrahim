import { r as reactExports, W as jsxRuntimeExports } from "./server-B4tYR2i0.js";
import { u as useNavigate, t as toast, s as supabase } from "./router-CHH3EHLw.js";
import { A as AuthShell, s as stringType } from "./AuthShell-eA5wBYYb.js";
import { I as Input } from "./input-B0iBLtlF.js";
import { L as Label } from "./label-8hceVvLD.js";
import { B as Button } from "./button-DahnRpZR.js";
import { L as LoaderCircle } from "./loader-circle-MmwBZIUn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./sun-DgOKdQX-.js";
import "./message-circle-CgIjghQi.js";
function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = reactExports.useState("");
  const [submitting, setSubmitting] = reactExports.useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    const schema = stringType().min(6, "Min 6 characters").max(72);
    const parsed = schema.safeParse(password);
    if (!parsed.success) return toast.error(parsed.error.issues[0].message);
    setSubmitting(true);
    const {
      error
    } = await supabase.auth.updateUser({
      password
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    toast.success("Password updated");
    navigate({
      to: "/app"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthShell, { title: "Set a new password", subtitle: "Enter a new password for your account", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "np", children: "New password" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "np", type: "password", value: password, onChange: (e) => setPassword(e.target.value), className: "mt-1.5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", disabled: submitting, className: "w-full gradient-primary text-primary-foreground border-0 shadow-glow hover:opacity-90", children: [
      submitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
      " Update password"
    ] })
  ] }) });
}
export {
  ResetPasswordPage as component
};
