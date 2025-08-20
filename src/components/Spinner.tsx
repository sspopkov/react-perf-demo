const Spinner = () => {
  return (
    <div className="d-flex align-items-center gap-2">
      <div className="spinner-border spinner-border-sm" role="status" />
      <span>Загрузка...</span>
    </div>
  );
};

export default Spinner;
