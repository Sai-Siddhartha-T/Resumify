// blocks/TimelineItem.jsx
const TimelineItem = ({ title, subtitle, duration, description }) => (
  <div className="relative mb-6">
    <span className="absolute -left-[11px] top-1 w-4 h-4 bg-blue-600 rounded-full" />
    <h4 className="font-semibold">{title}</h4>
    <p className="text-sm text-gray-600">{subtitle} • {duration}</p>
    <p className="mt-1">{description}</p>
  </div>
);

export default TimelineItem;
