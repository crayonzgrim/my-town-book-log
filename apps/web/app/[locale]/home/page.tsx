import { CurrentlyReading } from "../../../components/CurrentlyReading";
import { MyBooksSection } from "../../../components/MyBooksSection";
import { WantToReadList } from "../../../components/WantToReadList";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <CurrentlyReading />
      <WantToReadList />
      <MyBooksSection />
    </main>
  );
}
