export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah K.',
      location: 'New York, USA',
      text: 'As a complete beginner, I found this ebook incredibly helpful. The step-by-step instructions made it easy to start my yoga practice at home.',
      rating: 5
    },
    {
      name: 'Michael T.',
      location: 'London, UK',
      text: 'The breathing techniques section alone is worth the download. I feel more relaxed and energized throughout my day.',
      rating: 5
    },
    {
      name: 'Priya M.',
      location: 'Mumbai, India',
      text: 'I love how the ebook explains modifications for different body types. It made yoga accessible for me despite my limited flexibility.',
      rating: 5
    },
    {
      name: 'David L.',
      location: 'Sydney, Australia',
      text: 'The daily routine builder helped me create a consistent practice. I now do yoga every morning and feel amazing.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          What Others Are Saying
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-700 italic mb-4">
                \"{testimonial.text}\"
              </p>
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star, i) => (
                    <svg key={i} className="h-4 w-4" fill={i < testimonial.rating ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.88-1.867a1 1 0 00-1.175 0l-2.88 1.867a1 1 0 00-1.54-1.118l1.07-3.292c-.3-.921-.38-1.81-.588-1.81h-3.462a1 1 0 00-.95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div>
                  <h3 className="text-gray-900 font-medium">{testimonial.name}</h3>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
