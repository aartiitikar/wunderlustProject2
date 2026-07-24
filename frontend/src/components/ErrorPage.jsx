function ErrorPage({ message }) {
  return (
    <div className="row mt-3">
      <div className="alert alert-danger col-6 offset-3" role="alert">
        <p className="alert-heading">{message || "Something went wrong"}</p>
      </div>
    </div>
  );
}

export default ErrorPage;
