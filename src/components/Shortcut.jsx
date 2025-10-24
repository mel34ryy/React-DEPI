function Shortcut({ children, src }) {
  return (
    <div className="d-flex align-items-center gap-2 mb-2">
      <img src={src} alt="shortcut" />
      {children}
    </div>
  );
}

export default Shortcut;
