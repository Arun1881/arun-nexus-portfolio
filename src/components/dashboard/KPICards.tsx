export default function KPICards() {
  const cards = [
    {
      title: "Experience",
      value: "3+",
      sub: "Years",
      color: "cyan",
      icon: "💼",
    },
    {
      title: "Projects",
      value: "4+",
      sub: "Completed",
      color: "purple",
      icon: "📊",
    },
    {
      title: "Certificates",
      value: "3",
      sub: "Earned",
      color: "green",
      icon: "🏆",
    },
    {
      title: "GitHub",
      value: "Active",
      sub: "Portfolio",
      color: "blue",
      icon: "💻",
    },
  ];

  const colors = {
    cyan: {
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20",
      text: "text-cyan-400",
    },
    purple: {
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
      text: "text-purple-400",
    },
    green: {
      bg: "bg-green-500/10",
      border: "border-green-500/20",
      text: "text-green-400",
    },
    blue: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
      text: "text-blue-400",
    },
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      {cards.map((card) => {
        const style = colors[card.color as keyof typeof colors];

        return (
          <div
            key={card.title}
            className={`rounded-2xl p-5 border ${style.border} ${style.bg} hover:scale-105 transition duration-300`}
          >
            <div className="flex justify-between items-center mb-4">
              <span className="text-3xl">{card.icon}</span>

              <div className={`text-3xl font-bold ${style.text}`}>
                {card.value}
              </div>
            </div>

            <h4 className="text-white font-semibold">
              {card.title}
            </h4>

            <p className="text-slate-400 text-sm">
              {card.sub}
            </p>
          </div>
        );
      })}
    </div>
  );
}