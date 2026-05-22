import { useNavigate } from 'react-router';
import './ReceiptCard.css';

const ReceiptCard = () => {
  const navigate = useNavigate();

  const data = JSON.parse(localStorage.getItem('bookData'));

  // Guard or Early Return
  if (!data) {
    return (
      <div className="receipt-container">
        <div className="receipt-card">
          <h2>No Booking Found</h2>
          <button onClick={() => navigate('/')}>
            Back to Registration
          </button>
        </div>
      </div>
    );
  }

  // Sample pricing
  const courtPricePerHour = 200;
  const paddlePrice = data.paddle ? 100 : 0;

  const total =
    Number(data.hours) * courtPricePerHour +
    paddlePrice * Number(data.players);

  return (
    <div className='receipt-container'>
      <div className='receipt-card'>
        <h1>Booking Receipt</h1>

        <div className='receipt-details'>
          <div className='row'>
            <span>Full Name:</span>
            <span>{data.fullName}</span>
          </div>

          <div className='row'>
            <span>Date:</span>
            <span>{data.date}</span>
          </div>

          <div className='row'>
            <span>Time:</span>
            <span>{data.time}</span>
          </div>

          <div className='row'>
            <span>Players:</span>
            <span>{data.players}</span>
          </div>

          <div className='row'>
            <span>Hours:</span>
            <span>{data.hours}</span>
          </div>

          <div className='row'>
            <span>Paddle Rental:</span>
            <span>{data.paddle ? 'Yes' : 'No'}</span>
          </div>
        </div>

        <hr />

        <div className='receipt-summary'>
          <div className='row'>
            <span>Court Fee:</span>
            <span>₱{Number(data.hours) * courtPricePerHour}</span>
          </div>

          {data.paddle && (
            <div className='row'>
              <span>Paddle Rental:</span>
              <span>₱{paddlePrice * Number(data.players)}</span>
            </div>
          )}

          <div className='row total'>
            <span>Total:</span>
            <span>₱{total}</span>
          </div>
        </div>

        <button
          className='back-btn'
          onClick={() => {
            navigate('/')
            localStorage.removeItem('bookData')
          }}
        >
          Back
        </button>
      </div>
    </div>
  )
};

export default ReceiptCard;