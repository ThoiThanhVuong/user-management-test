import '../style/SignupModal.css';

export default function SuccessModal({ message, onClose }) {
  return (
    <div className="overlay">
      <div className="modal">
        <p>{message}</p>

        <div className="footer" style={{marginTop: 10}}>
          <button onClick={onClose} className="submit-btn">CLOSE</button>
        </div>
      </div>
    </div>
  )
}