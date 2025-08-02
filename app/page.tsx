import CollegeList from './components/CollegeList';

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        College Vidya MBA Programs
      </h1>
      <CollegeList />
    </main>
  );
}