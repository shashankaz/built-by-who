type ServiceListProps = { title: string; items: string[] };

export const ServiceList: React.FC<ServiceListProps> = ({ title, items }) => {
  return (
    <div>
      <h3 className="font-display text-xl font-semibold tracking-tight">
        {title}
      </h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item} className="py-3.5 text-lg">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
