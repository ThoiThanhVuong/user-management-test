import { useState } from "react"
import { createUser } from "../services/api";
import '../style/SignupModal.css';
export default function SignupModal({onClose,onSuccess}){
    const [form,setForm]= useState({
        email: '',
        firstName: '',
        lastName: '',
        password: '',
        reTypePassword:''
    })
    const [loading,setLoading] = useState(false);
    const handleChange =(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    const handelSubmit =async()=>{
        if (!form.email.includes('@')) {
            return alert('Invalid email')
        }
        
        // Password strength validation: Min 6 characters, at least one uppercase, one number
        const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
        if (!passwordRegex.test(form.password)) {
            return alert('Password must be at least 6 characters long, contain at least one uppercase letter and one number.');
        }

        if (form.password !== form.reTypePassword) {
            return alert('Password do not match')
        }
        try {
            setLoading(true);
            const { reTypePassword, ...submitData } = form;
            const res = await createUser(submitData);
            onSuccess(res.data.email);
            onClose();
        } catch (error) {
           alert(error.response?.data?.message || 'Error')
        }finally{
            setLoading(false);
        }
    }
return (
    <div className="overlay">
      <div className="modal">
        
        <h3 style={{ marginBottom: 5 }}>SIGN UP FORM</h3>
        <p style={{ fontSize: 12, color: '#666' }}>
          Fill in the form below to sign up a new user.
        </p>

        <input name="email" placeholder="Email" onChange={handleChange} className="input" />
        <input name="firstName" placeholder="First Name" onChange={handleChange} className="input" />
        <input name="lastName" placeholder="Last Name" onChange={handleChange} className="input" />
        <input name="password" placeholder="Password" type="password" onChange={handleChange} className="input" />
        <input name="reTypePassword" placeholder="Re-type Password" type="password" onChange={handleChange} className="input" />
        <div className="footer">
          <button onClick={onClose} className="cancel-btn">
            CANCEL
          </button>

          <button onClick={handelSubmit} disabled={loading} className="submit-btn">
            {loading ? 'Loading...' : 'SIGN UP'}
          </button>
        </div>

      </div>
    </div>
  )

}
 