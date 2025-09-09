import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import axios from 'axios';
import WeatherAlert from './WeatherAlert';
import GovernmentBeneficiaries from './GovernmentBenficiaries';

const FarmerLivestock = () => {
  // Dummy farmer details
  const [farmer] = useState({
    fullName: "Ravi Kumar",
    phone: "9876543210",
    aadharNumber: "1234-5678-9012",
    landArea: "5 acres",
    cropSowing: "Wheat, Rice"
  });

  const [showForm, setShowForm] = useState(true); // Toggle form visibility
  const [savedProfile, setSavedProfile] = useState(null); // Store submitted profile

  const { register, control, handleSubmit, reset } = useForm({
    defaultValues: {
      cultivationPractices: '',
      landHoldings: '',
      landUnit: 'acre',
      crops: [{ name: '', quantity: '', unit: 'kg' }],
      livestock: [{ type: '', count: '', rearingPractices: '' }]
    }
  });

  const { fields: cropFields, append: appendCrop } = useFieldArray({
    control,
    name: 'crops'
  });

  const { fields: livestockFields, append: appendLivestock } = useFieldArray({
    control,
    name: 'livestock'
  });

  const onSubmit = async (data) => {
    try {
      // Optional: send to server
      // await axios.post('/api/farmer/profile', data);

      // Save profile locally
      setSavedProfile(data);
      setShowForm(false);
      reset(); // Optional, if form is reused later
    } catch (err) {
      console.error(err);
      alert('Something went wrong.');
    }
  };

  return (
    <>
      <div className="max-w-3xl mx-auto p-6">
        {/* Farmer Info */}
        <div className="mb-6 p-4 border rounded bg-gray-50">
          <h2 className="text-xl font-bold mb-2 text-violet-700">Farmer Details</h2>
          <p><strong>Full Name:</strong> {farmer.fullName}</p>
          <p><strong>Phone:</strong> {farmer.phone}</p>
          <p><strong>Aadhar Number:</strong> {farmer.aadharNumber}</p>
          <p><strong>Land Area:</strong> {farmer.landArea}</p>
          <p><strong>Crop Sowing:</strong> {farmer.cropSowing}</p>
        </div>

        {/* Conditional Form */}
        {showForm ? (
          <>
            <h2 className="text-2xl font-bold mb-4">Add Profile</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              <div>
                <label className="block font-semibold">Cultivation Practices</label>
                <input
                  {...register('cultivationPractices', { required: true })}
                  className="w-full p-2 border rounded"
                  placeholder="Organic, Conventional, etc."
                />
              </div>

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block font-semibold">Land Holdings</label>
                  <input
                    type="number"
                    {...register('landHoldings', { required: true })}
                    className="w-full p-2 border rounded"
                    placeholder="e.g. 5"
                  />
                </div>
                <div className="flex-1">
                  <label className="block font-semibold">Unit</label>
                  <select {...register('landUnit')} className="w-full p-2 border rounded">
                    <option value="acre">Acre</option>
                    <option value="hectare">Hectare</option>
                  </select>
                </div>
              </div>

              {/* Crops */}
              <div>
                <h3 className="text-lg font-semibold mt-6 mb-2">Crops</h3>
                {cropFields.map((item, index) => (
                  <div key={item.id} className="grid grid-cols-3 gap-4 mb-2">
                    <input {...register(`crops.${index}.name`)} placeholder="Crop Name" className="p-2 border rounded" />
                    <input type="number" {...register(`crops.${index}.quantity`)} placeholder="Quantity" className="p-2 border rounded" />
                    <select {...register(`crops.${index}.unit`)} className="p-2 border rounded">
                      <option value="kg">kg</option>
                      <option value="quintal">quintal</option>
                    </select>
                  </div>
                ))}
                <button type="button" onClick={() => appendCrop({ name: '', quantity: '', unit: 'kg' })} className="text-sm text-blue-600 mt-1">
                  + Add Crop
                </button>
              </div>

              {/* Livestock */}
              <div>
                <h3 className="text-lg font-semibold mt-6 mb-2">Livestock</h3>
                {livestockFields.map((item, index) => (
                  <div key={item.id} className="grid grid-cols-3 gap-4 mb-2">
                    <input {...register(`livestock.${index}.type`)} placeholder="Type (e.g., Cow)" className="p-2 border rounded" />
                    <input type="number" {...register(`livestock.${index}.count`)} placeholder="Count" className="p-2 border rounded" />
                    <input {...register(`livestock.${index}.rearingPractices`)} placeholder="Rearing Practice" className="p-2 border rounded" />
                  </div>
                ))}
                <button type="button" onClick={() => appendLivestock({ type: '', count: '', rearingPractices: '' })} className="text-sm text-blue-600 mt-1">
                  + Add Livestock
                </button>
              </div>

              <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
                Add Profile
              </button>
            </form>
          </>
        ) : (
          savedProfile && (
            <div className="mt-6 border rounded p-4 bg-green-50">
              <h2 className="text-xl font-bold mb-4 text-green-700">Submitted Profile</h2>
              <p><strong>Cultivation Practices:</strong> {savedProfile.cultivationPractices}</p>
              <p><strong>Land Holdings:</strong> {savedProfile.landHoldings} {savedProfile.landUnit}</p>

              <div className="mt-4">
                <h3 className="font-semibold">Crops:</h3>
                <ul className="list-disc list-inside">
                  {savedProfile.crops.map((crop, i) => (
                    <li key={i}>{crop.name} - {crop.quantity} {crop.unit}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4">
                <h3 className="font-semibold">Livestock:</h3>
                <ul className="list-disc list-inside">
                  {savedProfile.livestock.map((animal, i) => (
                    <li key={i}>{animal.type} - {animal.count} ({animal.rearingPractices})</li>
                  ))}
                </ul>
              </div>

              {/* Wrapped Government Beneficiaries Component */}
              {/* <div className="mt-6">
                <GovernmentBeneficiaries />
              </div> */}
            </div>
          )
        )}
      </div>
                    {/* Wrapped Government Beneficiaries Component */}
              <div className="mt-6">
                <GovernmentBeneficiaries />
              </div>


      {/* WeatherAlert Component Holder */}
      <div className="max-w-3xl mx-auto p-6">
        <WeatherAlert />
      </div>
    </>
  );
};

export default FarmerLivestock;
