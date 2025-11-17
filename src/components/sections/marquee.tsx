export default function Marquee() {
  return (
    <div className="bg-primary text-primary-foreground py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-lg font-bold mx-4">
            • MOISÉS MOTA ADVOCACIA
          </span>
        ))}
      </div>
    </div>
  );
}
