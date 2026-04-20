import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { RootLayout } from "@/layouts/RootLayout";
import { Home } from "@/pages/Home";
import { Verify } from "@/pages/Verify";
import { NotFound } from "@/pages/NotFound";

const Admin = lazy(async () => {
  const m = await import("@/pages/Admin");
  return { default: m.Admin };
});
const Student = lazy(async () => {
  const m = await import("@/pages/Student");
  return { default: m.Student };
});

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-slate-500 dark:text-slate-400">
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="verify" element={<Verify />} />
        <Route
          path="student"
          element={
            <Suspense fallback={<PageLoader />}>
              <Student />
            </Suspense>
          }
        />
        <Route
          path="admin"
          element={
            <Suspense fallback={<PageLoader />}>
              <Admin />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
