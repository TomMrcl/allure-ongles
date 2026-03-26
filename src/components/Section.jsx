export default function Section({ title, subtitle, children, isDark = false }) {
  return (
    <section className={`py-16 md:py-20 ${isDark ? 'bg-gray-50' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {title.split(' ').map((word, index, arr) => (
                  <span key={index}>
                    {word === 'ongles' ? (
                      <span className="text-accent-600">{word}</span>
                    ) : (
                      word
                    )}
                    {index < arr.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </h2>
            )}
            {subtitle && (
              <p className="text-gray-600 text-lg">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
