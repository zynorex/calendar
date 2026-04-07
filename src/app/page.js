import WallCalendar from '@/components/WallCalendar';

export default function Home() {
  return (
    <main style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px 0',
    }}>
      <WallCalendar />
    </main>
  );
}
