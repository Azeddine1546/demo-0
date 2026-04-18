export default function Benefits() {
  const benefits = [
    {
      icon: '🧘',
      title: 'Learn Fundamental Poses',
      description: 'Master 30+ essential yoga poses with step-by-step instructions and alignment tips.'
    },
    {
      icon: '💨',
      title: 'Breathing Techniques',
      description: 'Discover pranayama practices to reduce stress, increase energy, and improve focus.'
    },
    {
      icon: '📅',
      title: 'Daily Routine Builder',
      description: 'Create a personalized yoga practice that fits your schedule and goals.'
    },
    {
      icon: '❤️',
      title: 'Mind-Body Connection',
      description: 'Understand how yoga improves flexibility, strength, and mental clarity.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          What You'll Gain
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
