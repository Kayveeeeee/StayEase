import React, { useState } from 'react'
import Title from '../../components/Title'
import { assets } from '../../assets/assets'
import toast from 'react-hot-toast'

const AddRoom = () => {

  const [images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null
  })

  const [inputs, setInputs] = useState({
    roomType: '',
    pricePerNight: 0,
    amenities: {
      'Free Wifi': false,
      'Free Breakfast': false,
      'Room Service': false,
      'Mountain View': false,
      'Pool Access': false,
    }
  })

  const [loading, setLoading] = useState(false)

  const onSubmitHandler = (e) => {
    e.preventDefault()

    // Validate fields
    if (
      !inputs.roomType ||
      !inputs.pricePerNight ||
      !Object.values(images).some(image => image)
    ) {
      toast.error("Please fill in all the details")
      return
    }

    setLoading(true)

    // Simulate API delay
    setTimeout(() => {
      // Create mock room data
      const newRoom = {
        _id: Date.now(),
        roomType: inputs.roomType,
        pricePerNight: inputs.pricePerNight,
        amenities: Object.keys(inputs.amenities).filter(key => inputs.amenities[key]),
        isAvailable: true,
        images: Object.values(images).filter(Boolean).map(file => URL.createObjectURL(file))
      }

      console.log("New Room Added:", newRoom)
      toast.success("Room added successfully (UI only)")

      // Reset form
      setInputs({
        roomType: '',
        pricePerNight: 0,
        amenities: {
          'Free Wifi': false,
          'Free Breakfast': false,
          'Room Service': false,
          'Mountain View': false,
          'Pool Access': false,
        }
      })
      setImages({ 1: null, 2: null, 3: null, 4: null })
      setLoading(false)
    }, 1000)
  }

  return (
    <form onSubmit={onSubmitHandler}>
      <Title
        align='left'
        font='outfit'
        title='Add Room'
        subTitle='Fill in the room details, pricing, and amenities. This version works without authentication.'
      />

      <p className='text-gray-800 mt-10'>Images</p>
      <div className='grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap'>
        {Object.keys(images).map((key) => (
          <label htmlFor={`roomImage${key}`} key={key}>
            <img
              className='max-h-13 cursor-pointer opacity-80'
              src={images[key] ? URL.createObjectURL(images[key]) : assets.uploadArea}
              alt=""
            />
            <input
              type="file"
              accept='image/*'
              id={`roomImage${key}`}
              hidden
              onChange={e => setImages({ ...images, [key]: e.target.files[0] })}
            />
          </label>
        ))}
      </div>

      <div className='w-full flex max-sm:flex-col sm:gap-4 mt-4'>
        <div className='flex-1 max-w-48'>
          <p className='text-gray-800 mt-4'>Room Type</p>
          <select
            value={inputs.roomType}
            onChange={e => setInputs({ ...inputs, roomType: e.target.value })}
            className='border opacity-70 border-gray-300 mt-1 rounded p-2'
          >
            <option value="">Select Room Type</option>
            <option value="Single Bed">Single Bed</option>
            <option value="Double Bed">Double Bed</option>
            <option value="Luxury Room">Luxury Room</option>
            <option value="Family Suite">Family Suite</option>
          </select>
        </div>
        <div>
          <p className='mt-4 text-gray-800'>
            Price <span className='text-xs'>/night</span>
          </p>
          <input
            type="number"
            placeholder='0'
            className='border border-gray-300 mt-1 rounded p-2 w-24'
            value={inputs.pricePerNight}
            onChange={e => setInputs({ ...inputs, pricePerNight: e.target.value })}
          />
        </div>
      </div>

      <p className='text-gray-800 mt-4'>Amenities</p>
      <div className="flex flex-col flex-wrap mt-1 text-gray-400 max-w-sm">
        {Object.keys(inputs.amenities).map((amenity, index) => (
          <div key={index}>
            <input
              type="checkbox"
              id={`amenities${index}`}
              checked={inputs.amenities[amenity]}
              onChange={() =>
                setInputs({
                  ...inputs,
                  amenities: {
                    ...inputs.amenities,
                    [amenity]: !inputs.amenities[amenity]
                  }
                })
              }
            />
            <label htmlFor={`amenities${index}`}> {amenity}</label>
          </div>
        ))}
      </div>

      <button
        className='bg-primary text-white px-8 py-2 rounded mt-8 cursor-pointer'
        disabled={loading}
      >
        {loading ? 'loading...' : 'Add Room'}
      </button>
    </form>
  )
}

export default AddRoom
