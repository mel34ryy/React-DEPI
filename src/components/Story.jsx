function Story({ src1, src2, children }) {
  return (
    <div className="bg-white m-0 p-1">
      <img src={src1} alt="story" className="mb-2" />
      <div className="person d-flex gap-2">
        <img src={src2} alt="human" />
        <span>{children}</span>
      </div>
    </div>
  );
}

export default Story;
