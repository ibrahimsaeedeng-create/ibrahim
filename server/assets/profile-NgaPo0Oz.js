import { r as reactExports, W as jsxRuntimeExports } from "./server-B4tYR2i0.js";
import { a as useAuth, t as toast, s as supabase } from "./router-CHH3EHLw.js";
import { A as Avatar, b as AvatarImage, c as AvatarFallback } from "./avatar-ChTvejYi.js";
import { c as createLucideIcon, b as cn, B as Button } from "./button-DahnRpZR.js";
import { I as Input } from "./input-B0iBLtlF.js";
import { L as Label } from "./label-8hceVvLD.js";
import { i as initials } from "./profile-utils-X1bNo8Fx.js";
import { L as LoaderCircle } from "./loader-circle-MmwBZIUn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  [
    "path",
    {
      d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
      key: "18u6gg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode);
const Textarea = reactExports.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        className: cn(
          "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
function ProfilePage() {
  const {
    user,
    profile,
    refreshProfile
  } = useAuth();
  const [displayName, setDisplayName] = reactExports.useState("");
  const [bio, setBio] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [uploading, setUploading] = reactExports.useState(false);
  const fileRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name ?? "");
      setBio(profile.bio ?? "");
    }
  }, [profile]);
  const onSave = async () => {
    if (!user) return;
    setSaving(true);
    const {
      error
    } = await supabase.from("profiles").update({
      display_name: displayName.trim().slice(0, 50),
      bio: bio.trim().slice(0, 280)
    }).eq("id", user.id);
    setSaving(false);
    if (error) return toast.error(error.message);
    await refreshProfile();
    toast.success("Profile saved");
  };
  const onAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    if (file.size > 5 * 1024 * 1024) return toast.error("Image too large (max 5MB)");
    setUploading(true);
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${user.id}/${Date.now()}.${ext}`;
    const {
      error: upErr
    } = await supabase.storage.from("avatars").upload(path, file, {
      upsert: true
    });
    if (upErr) {
      setUploading(false);
      return toast.error(upErr.message);
    }
    const {
      data
    } = supabase.storage.from("avatars").getPublicUrl(path);
    await supabase.from("profiles").update({
      avatar_url: data.publicUrl
    }).eq("id", user.id);
    await refreshProfile();
    setUploading(false);
    toast.success("Avatar updated");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Profile" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "How others see you on Pulse." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 glass border rounded-2xl p-6 animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-20 h-20 ring-2 ring-primary/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src: profile?.avatar_url ?? void 0 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "gradient-primary text-primary-foreground text-xl", children: initials(profile?.username) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => fileRef.current?.click(), className: "absolute -bottom-1 -right-1 w-8 h-8 rounded-full gradient-primary text-primary-foreground flex items-center justify-center shadow-glow hover:opacity-90", disabled: uploading, children: uploading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: fileRef, type: "file", accept: "image/*", hidden: true, onChange: onAvatarChange })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-semibold", children: [
            "@",
            profile?.username
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: user?.email })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dn", children: "Display name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { id: "dn", value: displayName, onChange: (e) => setDisplayName(e.target.value), maxLength: 50, className: "mt-1.5" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bio", children: "Bio" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Textarea, { id: "bio", value: bio, onChange: (e) => setBio(e.target.value), maxLength: 280, rows: 3, className: "mt-1.5", placeholder: "Tell people a bit about yourself..." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
            bio.length,
            "/280"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: onSave, disabled: saving, className: "gradient-primary text-primary-foreground border-0 shadow-glow", children: [
          saving && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
          " Save changes"
        ] })
      ] })
    ] })
  ] }) });
}
export {
  ProfilePage as component
};
