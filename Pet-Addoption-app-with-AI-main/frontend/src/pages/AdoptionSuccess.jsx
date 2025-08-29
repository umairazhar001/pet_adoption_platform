import { useLocation, useNavigate } from "react-router-dom";

const AdoptionSuccess = () => {
  const { state } = useLocation();
  const { pet } = state || {};
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Application Submitted Successfully!</h2>
        
        {pet && (
          <p className="mb-6 text-gray-600">
            Thank you for your interest in adopting <span className="font-semibold">{pet.petName}</span>. 
            We've received your application and will review it shortly.
          </p>
        )}
        
        <p className="mb-6 text-gray-600">
          Our team will contact you within 2-3 business days to discuss next steps.
        </p>
        
        <button
          onClick={() => navigate('/home')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-300"
        >
          Browse More Pets
        </button>
      </div>
    </div>
  );
};

export default AdoptionSuccess;