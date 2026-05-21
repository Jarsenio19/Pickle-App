import React from 'react'
import { useNavigate } from 'react-router';
import './CongratulationCard.css'

const CongratulationCard = () => {
  const navigate = useNavigate()
  return (
    <div className="success-container">
      <div className="success-card">
        <h1>🎉 Congratulations!</h1>
        <p>Your registration was successful.</p>

        <button onClick={() => navigate('/receipt')}>
          Check the Schedule
        </button>
      </div>
    </div>
  )
}

export default CongratulationCard