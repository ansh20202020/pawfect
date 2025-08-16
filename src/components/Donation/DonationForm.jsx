import React, { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { toast } from 'react-toastify'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

function DonationCheckout({ amount, onSuccess }) {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    if (!stripe || !elements) return

    try {
      setLoading(true)
      
      // In a real application, you would call your backend to create a payment intent
      // For this example, we'll simulate a successful payment
      
      toast.success(`Thank you for your donation of $${amount}!`)
      onSuccess()
    } catch (error) {
      toast.error('Payment failed: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 p-4 rounded-lg">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
            },
          }}
        />
      </div>
      
      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full btn-primary disabled:opacity-50"
      >
        {loading ? 'Processing...' : `Donate $${amount}`}
      </button>
    </form>
  )
}

function DonationForm() {
  const [selectedAmount, setSelectedAmount] = useState(25)
  const [customAmount, setCustomAmount] = useState('')
  const [showCheckout, setShowCheckout] = useState(false)

  const presetAmounts = [10, 25, 50, 100]

  function handleDonateClick() {
    const amount = customAmount ? parseFloat(customAmount) : selectedAmount
    if (amount < 1) {
      toast.error('Minimum donation amount is $1')
      return
    }
    setShowCheckout(true)
  }

  function handleSuccess() {
    setShowCheckout(false)
    setCustomAmount('')
    setSelectedAmount(25)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Help Save Lives
        </h1>
        <p className="text-lg text-gray-600">
          Your donation helps us provide food, medical care, and shelter for pets in need.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        {!showCheckout ? (
          <>
            <h3 className="text-xl font-semibold mb-6">Choose Donation Amount</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {presetAmounts.map(amount => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount)
                    setCustomAmount('')
                  }}
                  className={`py-3 px-4 rounded-lg border-2 transition ${
                    selectedAmount === amount && !customAmount
                      ? 'border-blue-500 bg-blue-50 text-blue-600'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Or enter custom amount
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  placeholder="0.00"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="pl-8 input-field"
                />
              </div>
            </div>

            <button onClick={handleDonateClick} className="w-full btn-primary">
              Proceed to Payment
            </button>
          </>
        ) : (
          <Elements stripe={stripePromise}>
            <div>
              <h3 className="text-xl font-semibold mb-6">
                Complete Your Donation
              </h3>
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-blue-800">
                  Donation Amount: <span className="font-semibold">
                    ${customAmount || selectedAmount}
                  </span>
                </p>
              </div>
              <DonationCheckout
                amount={customAmount || selectedAmount}
                onSuccess={handleSuccess}
              />
              <button
                onClick={() => setShowCheckout(false)}
                className="w-full btn-secondary mt-4"
              >
                Back
              </button>
            </div>
          </Elements>
        )}
      </div>
    </div>
  )
}

export default DonationForm
