export default function ReviewSection() {
  const reviews = [
    { name: "Reza", text: "Mantap Rekomendasi", platform: "Whatsapp" },
    { name: "Putri", text: "Pempek Favorite", platform: "Instagram" },
    { name: "Tian", text: "Rasa-nya Mantap", platform: "Youtube" },
  ];

  return (
    <section className="container mx-auto py-16 px-4">
      <h2 className="text-3xl font-bold mb-10">Review</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((r, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <p className="text-lg font-medium mb-6 leading-relaxed">
              “{r.text}”
            </p>
            <div>
              <p className="font-semibold text-gray-900">{r.name}</p>
              <p className="text-sm text-gray-500">{r.platform}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
