import GridComponent from "./components/grid";
import ModeToggle from "./components/mode-toggle";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ModeToggle />
      <GridComponent />
    </div>
  );
}
