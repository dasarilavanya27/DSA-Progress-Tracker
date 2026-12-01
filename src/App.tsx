import { Route, Routes } from "react-router-dom";
import { AppStoreProvider } from "@/store/AppStore";
import { Layout } from "@/components/Layout";
import { Dashboard } from "@/pages/Dashboard";
import { Plan } from "@/pages/Plan";
import { Problems } from "@/pages/Problems";
import { DailyTracker } from "@/pages/DailyTracker";
import { FocusTimer } from "@/pages/FocusTimer";
import { Progress } from "@/pages/Progress";
import { Challenge } from "@/pages/Challenge";
import { Notes } from "@/pages/Notes";

export default function App() {
  return (
    <AppStoreProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/daily" element={<DailyTracker />} />
          <Route path="/focus" element={<FocusTimer />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/challenge" element={<Challenge />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </Layout>
    </AppStoreProvider>
  );
}
