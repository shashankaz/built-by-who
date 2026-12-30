type ServiceListProps = { title: string; items: string[] };

export const ServiceList: React.FC<ServiceListProps> = ({ title, items }) => {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
        {title}
      </h3>
      <ul className="mt-3 divide-y divide-line border-y border-line sm:mt-4">
        {items.map((item) => (
          <li key={item} className="py-3 text-base sm:py-3.5 sm:text-lg">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
