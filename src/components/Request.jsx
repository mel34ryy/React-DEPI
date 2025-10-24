function Request({ src, children }) {
  return (
    <div className="mb-3 p-3" style={{ backgroundColor: "#F9F9F9" }}>
      <div className="new d-flex justify-content-between">
        <div className="img d-flex align-items-center gap-2">
          <img
            style={{ width: "35px", height: "35px" }}
            className="img-fluid"
            src={src}
            alt="human"
          />
          <p className="m-0">{children}</p>
        </div>
        <p>4H</p>
      </div>
      <div className="buttons d-flex justify-content-evenly mt-3">
        <button className="border-0 rounded-3 bg-primary text-white px-4 px-xxl-5 py-1">
          Confirm
        </button>
        <button className="border-0 rounded-3 px-4 px-xxl-5 py-1">
          Delete
        </button>
      </div>
    </div>
  );
}

export default Request;
