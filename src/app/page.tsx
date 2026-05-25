import Card from "./components/card"

export default function Home() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex flex-col gap-6">
        <Card name="Katya" desc="cinamonroll lover" img="https://i.pinimg.com/736x/b1/1a/9f/b11a9f2fcb51063c875919564981c2f0.jpg" />
        <Card name="Olya" desc="kuromi lover" img="https://i.pinimg.com/1200x/d1/2f/dc/d12fdc235cf8cc65639b077a454a0313.jpg" />
        <Card name="Sonya" desc="badzmaru lover" img="https://i.pinimg.com/736x/22/fc/7a/22fc7ad5962325201fd0340e7a0784db.jpg" />
      </div>
    </div>
  );
}
