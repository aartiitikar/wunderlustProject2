import { useFlash } from "../context/FlashContext";

function Flash() {
  const { success, error, dismissSuccess, dismissError } = useFlash();

  return (
    <>
      {success.map((msg, i) => (
        <div key={`s-${i}`} className="alert alert-success alert-dismissable fade show col-6 offset-3" role="alert">
          {msg}
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={() => dismissSuccess(i)}
          ></button>
        </div>
      ))}
      {error.map((msg, i) => (
        <div key={`e-${i}`} className="alert alert-danger alert-dismissable fade show col-6 offset-3" role="alert">
          {msg}
          <button
            type="button"
            className="btn-close"
            aria-label="Close"
            onClick={() => dismissError(i)}
          ></button>
        </div>
      ))}
    </>
  );
}

export default Flash;
