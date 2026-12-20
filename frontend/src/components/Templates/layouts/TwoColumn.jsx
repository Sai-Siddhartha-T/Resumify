// layouts/TwoColumn.jsx
const TwoColumn = ({ left, right }) => (
  <div className="grid grid-cols-3 min-h-screen">
    <aside className="col-span-1 bg-gray-100 p-6">
      {left}
    </aside>
    <main className="col-span-2 p-8">
      {right}
    </main>
  </div>
);

export default TwoColumn;
