export default function Stars({ rating = 0 }) {
  return (
    <span className="text-base text-yellow-400" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= rating ? "" : "text-gray-300"}>
          ★
        </span>
      ))}
    </span>
  );
}