import '../style/SignupModal.css';

export default function DeleteModal({ onClose, onConfirm }) {
  return (
    <div className="overlay">
      <div className="modal">
        <h3>Delete user?</h3>
        <p>Are you sure you want to delete this user?</p>

        <div className="footer">
          <button onClick={onClose} className="cancel-btn">CANCEL</button>
          <button onClick={onConfirm} className="submit-btn" style={{backgroundColor: '#d32f2f'}}>DELETE</button>
        </div>
      </div>
    </div>
  )
}