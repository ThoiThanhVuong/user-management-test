import '../style/SignupModal.css';

export default function ExportLoading() {
  return (
    <div className="overlay">
      <div className="modal" style={{textAlign: 'center'}}>
        <p>Exporting users...</p>
      </div>
    </div>
  )
}