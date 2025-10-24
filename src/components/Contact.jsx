function Contact({ src, children }) {
  return (
    <div className="d-flex align-items-center gap-2 mb-2">
      <img src={src} alt="human" />
      <p className="m-0">{children}</p>
    </div>
  );
}

export default Contact;
