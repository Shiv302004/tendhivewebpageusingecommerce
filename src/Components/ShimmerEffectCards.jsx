const ShimmerEffectCards = () => {
  return (
    <div className="shimmer-container">
      {[...Array(12)].map((_, index) => (
        <div key={index} className="shimmer-card"></div>
      ))}
    </div>
  );
};

export default ShimmerEffectCards;