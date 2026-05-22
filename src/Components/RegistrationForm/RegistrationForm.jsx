import { useEffect, useState } from 'react';
import ScrollReveal from 'scrollreveal';
import './RegistrationForm.css'
import { useNavigate } from 'react-router';

const RegistrationForm = () => {

  const [formData, setFormData] = useState({
    fullName: '',
    date: '',
    time: '',
    players: '',
    hours: '',
    paddle: false
  })

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    })
  }

  const navigate = useNavigate();
  const handleSumbit = (e) => {
    console.log('formData', formData)
    e.preventDefault()

    localStorage.setItem(
      "bookData",
      JSON.stringify(formData)
    )

    navigate("/congratulation");
  }

  // Design animation 
  useEffect(() => {
    const sr = ScrollReveal();

    const baseOption = {
      distance: "50px",
      origin: "bottom",
      duration: 1000,
      reset: true,
    };

    const reveals = [
      { selector: ".form-container", option: { origin: "right" } },
    ];

    reveals.forEach(({ selector, option }) => {
      sr.reveal(selector, {
        ...baseOption,
        ...option,
      });
    });
  }, []);

  const handleRadio = () => {
    setFormData((prev) => ({ ...prev, paddle: !prev.paddle }))
  }
  // -----------------------------

  return (
    <div className='container'>
      <div className='form-container'>
        <div className='wrapper'>
          <h3>Registration</h3>

          <form onSubmit={handleSumbit}>
            <div className='form-first'>
              <span className='title'>Personal Details</span>
              <div className='details-person'>
                {/* RIGHT */}
                <div className='fields'>
                  <div className='input-fields'>
                    <label>Full Name</label>
                    <input
                      type='text'
                      name='fullName'
                      placeholder='Enter your name'
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className='input-fields'>
                    <label>Date</label>
                    <input
                      type='date'
                      name='date'
                      onChange={handleChange}
                      value={formData.date}
                      required
                    />
                  </div>

                  <div className='input-fields'>
                    <label>Time</label>
                    <input
                      type='time'
                      name='time'
                      onChange={handleChange}
                      value={formData.time}
                      required
                    />
                  </div>
                </div>

                {/* LEFT */}
                <div className='fields'>
                  <div className='input-fields'>
                    <label>Number of Players</label>
                    <input
                      type='number'
                      name='players'
                      placeholder='Enter here...'
                      onChange={handleChange}
                      value={formData.players}
                      required
                    />
                  </div>

                  <div className='input-fields'>
                    <label>Hours</label>
                    <input
                      type='number'
                      name='hours'
                      placeholder='Enter here...'
                      onChange={handleChange}
                      value={formData.hours}
                      required
                    />
                  </div>

                  {/* CHECKBOX VS RADIOBUTTON */}
                  <div className='input-field'>
                    <label>Rent a Paddle?</label>
                    <div className='options'>
                      <span>Yes</span>
                      <input
                        onChange={handleRadio}
                        type='radio'
                        checked={formData.paddle}
                      />
                      <span>No</span>
                      <input
                        onChange={handleRadio}
                        type='radio'
                        checked={!formData.paddle}
                      />
                    </div>
                  </div>

                  
                </div>
              </div>
              <button type='submit' className='submit-btn'>
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
export default RegistrationForm