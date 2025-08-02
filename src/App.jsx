import Navbar from "./components/Navbar";
import IssMap from "./components/IssMap";
import Curiosities from "./components/Curiosities";
import Astronauts from "./components/Astronauts";
import Timeline from "./components/Timeline";

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Navbar />
      <main className="p-4">
        <IssMap />
        <Curiosities />
        <Astronauts />
        <Timeline />
      </main>
    </div>
  );
}
