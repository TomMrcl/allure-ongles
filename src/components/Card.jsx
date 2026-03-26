export default function Card({ icon: Icon, title, description, image }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {image ? (
        <div className="h-48 overflow-hidden background-cover bg-gray-200">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="bg-accent-100 p-8 flex items-center justify-center">
          {Icon && <Icon size={48} className="text-accent-600" />}
        </div>
      )}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
