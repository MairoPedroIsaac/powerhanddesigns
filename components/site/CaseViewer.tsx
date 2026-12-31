export default function CaseViewer() {
  return (
    <div className="cv" id="cv" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="cvTitle">
      <button type="button" className="cv-x mono" id="cvX" aria-label="Close case study">
        Close ✕
      </button>
      <div className="cv-body wrap" id="cvBody" />
    </div>
  );
}
