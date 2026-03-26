import { Link } from 'react-router-dom';

export default function Hero({ title, subtitle, image, cta, ctaLink, isDark = false }) {
  return (
    <div
      className="relative h-96 md:h-[500px] bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          {title.split(' ').map((word, index, arr) => (
            <span key={index}>
              {word === 'ongles' ? (
                <span className="text-accent-400">{word}</span>
              ) : (
                word
              )}
              {index < arr.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-100">{subtitle}</p>
        {cta && ctaLink && (
          <Link
            to={ctaLink}
            className="inline-block bg-accent-600 text-white px-8 py-3 rounded-full hover:bg-accent-700 transition-colors duration-300 font-semibold"
          >
            {cta}
          </Link>
        )}
      </div>
    </div>
  );
}
