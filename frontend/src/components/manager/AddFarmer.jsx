import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FaUser, FaPhone, FaIdCard, FaPlus, FaTrash } from 'react-icons/fa';
import { addFarmer } from '../../api'; // Ensure this path is correct


// --- A comprehensive validation schema for all fields ---
const validationSchema = yup.object().shape({
    // Basic Details
    fullName: yup.string().required("Full name is required"),
    phone: yup.string().matches(/^[0-9]{10}$/, "Phone number must be 10 digits").required("Phone number is required"),
    aadharNumber: yup.string().matches(/^\d{12}$/, "Aadhaar number must be 12 digits").required("Aadhaar number is required"),

    // Farming Profile
    cultivationPractices: yup.string().required("Cultivation practice is required"),
    landHoldings: yup.number().typeError("Must be a number").positive("Must be positive").required("Land holdings are required"),
    landUnit: yup.string().required(),

    // Dynamic Fields
    crops: yup.array().of(
        yup.object().shape({
            name: yup.string().required('Crop name is required'),
            quantity: yup.number().typeError("Must be a number").positive("Must be positive").required('Quantity is required'),
            unit: yup.string().required(),
        })
    ).min(1, "Please add at least one crop"),

    livestock: yup.array().of(
        yup.object().shape({
            type: yup.string().required('Livestock type is required'),
            count: yup.number().typeError("Must be a number").integer("Must be a whole number").positive("Must be positive").required('Count is required'),
            rearingPractices: yup.string(),
        })
    )
});

const AddFarmer = () => {
    const navigate = useNavigate();
    const { register, control, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: {
            fullName: "",
            phone: "",
            aadharNumber: "",
            cultivationPractices: '',
            landHoldings: '',
            landUnit: 'acre',
            crops: [{ name: '', quantity: '', unit: 'kg' }],
            livestock: []
        }
    });

    const { fields: cropFields, append: appendCrop, remove: removeCrop } = useFieldArray({ control, name: 'crops' });
    const { fields: livestockFields, append: appendLivestock, remove: removeLivestock } = useFieldArray({ control, name: 'livestock' });

    const onSubmit = async (data) => {
        console.log("Complete Farmer Data:", data);
        const response = await addFarmer(data);
        console.log("Response from API:", response.data);

        alert(`Farmer "${data.fullName}" and their profile have been added successfully!`);
        navigate('/manager-dashboard');
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-4xl mx-auto">
                <div className="bg-white rounded-xl shadow-xl p-8">
                    <h2 className="text-2xl font-bold mb-8 text-center text-gray-800">Add New Farmer and Profile</h2>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                        {/* --- Section 1: Basic Farmer Details --- */}
                        <fieldset className="border p-4 rounded-lg">
                            <legend className="text-lg font-semibold px-2 text-gray-700">Basic Information</legend>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600">Full Name</label>
                                    <input {...register('fullName')} placeholder="Full Name (As per Aadhaar)" className={`w-full p-2 mt-1 border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                    {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600">Phone Number</label>
                                    <input {...register('phone')} type="tel" placeholder="10-digit Phone Number" className={`w-full p-2 mt-1 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-600">Aadhaar Number</label>
                                    <input {...register('aadharNumber')} placeholder="12-digit Aadhaar Number" className={`w-full p-2 mt-1 border ${errors.aadharNumber ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                    {errors.aadharNumber && <p className="text-red-500 text-sm mt-1">{errors.aadharNumber.message}</p>}
                                </div>
                            </div>
                        </fieldset>

                        {/* --- Section 2: Farming Profile --- */}
                        <fieldset className="border p-4 rounded-lg">
                            <legend className="text-lg font-semibold px-2 text-gray-700">Farming Profile</legend>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600">Cultivation Practices</label>
                                    <input {...register('cultivationPractices')} placeholder="e.g., Organic, Conventional" className={`w-full p-2 mt-1 border ${errors.cultivationPractices ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                    {errors.cultivationPractices && <p className="text-red-500 text-sm mt-1">{errors.cultivationPractices.message}</p>}
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-grow">
                                        <label className="block text-sm font-medium text-gray-600">Land Holdings</label>
                                        <input type="number" step="0.01" {...register('landHoldings')} placeholder="e.g., 5" className={`w-full p-2 mt-1 border ${errors.landHoldings ? 'border-red-500' : 'border-gray-300'} rounded-md`}/>
                                        {errors.landHoldings && <p className="text-red-500 text-sm mt-1">{errors.landHoldings.message}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600">Unit</label>
                                        <select {...register('landUnit')} className="w-full p-2 mt-1 border border-gray-300 rounded-md">
                                            <option value="acre">Acre</option>
                                            <option value="hectare">Hectare</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </fieldset>
                        
                        {/* --- Section 3: Crops Table --- */}
                        <fieldset className="border p-4 rounded-lg">
                            <legend className="text-lg font-semibold px-2 text-gray-700">Crops Details</legend>
                            <div className="overflow-x-auto mt-2">
                                <table className="w-full">
                                    <thead>
                                        <tr>
                                            <th className="text-left p-2 text-sm font-medium text-gray-600">Crop Name</th>
                                            <th className="text-left p-2 text-sm font-medium text-gray-600">Quantity</th>
                                            <th className="text-left p-2 text-sm font-medium text-gray-600">Unit</th>
                                            <th className="w-10"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cropFields.map((item, index) => (
                                            <tr key={item.id}>
                                                <td><input {...register(`crops.${index}.name`)} placeholder="Crop Name" className={`w-full p-2 border ${errors.crops?.[index]?.name ? 'border-red-500' : 'border-gray-300'} rounded-md`}/></td>
                                                <td><input type="number" step="0.01" {...register(`crops.${index}.quantity`)} placeholder="Quantity" className={`w-full p-2 border ${errors.crops?.[index]?.quantity ? 'border-red-500' : 'border-gray-300'} rounded-md`}/></td>
                                                <td>
                                                    <select {...register(`crops.${index}.unit`)} className="w-full p-2 border border-gray-300 rounded-md">
                                                        <option value="kg">kg</option>
                                                        <option value="quintal">quintal</option>
                                                        <option value="ton">ton</option>
                                                    </select>
                                                </td>
                                                <td><button type="button" onClick={() => removeCrop(index)} className="text-red-500 hover:text-red-700 p-2"><FaTrash/></button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {errors.crops && <p className="text-red-500 text-sm mt-2">{errors.crops.message || errors.crops.root?.message}</p>}
                            <button type="button" onClick={() => appendCrop({ name: '', quantity: '', unit: 'kg' })} className="mt-2 text-sm text-green-600 hover:text-green-800 font-semibold flex items-center"><FaPlus className="mr-1"/> Add Another Crop</button>
                        </fieldset>

                        {/* --- Section 4: Livestock Table --- */}
                        <fieldset className="border p-4 rounded-lg">
                             <legend className="text-lg font-semibold px-2 text-gray-700">Livestock Details</legend>
                            <div className="overflow-x-auto mt-2">
                                <table className="w-full">
                                    <thead>
                                        <tr>
                                            <th className="text-left p-2 text-sm font-medium text-gray-600">Type</th>
                                            <th className="text-left p-2 text-sm font-medium text-gray-600">Count</th>
                                            <th className="text-left p-2 text-sm font-medium text-gray-600">Rearing Practices</th>
                                            <th className="w-10"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {livestockFields.map((item, index) => (
                                             <tr key={item.id}>
                                                <td><input {...register(`livestock.${index}.type`)} placeholder="e.g., Cow" className={`w-full p-2 border ${errors.livestock?.[index]?.type ? 'border-red-500' : 'border-gray-300'} rounded-md`}/></td>
                                                <td><input type="number" {...register(`livestock.${index}.count`)} placeholder="Count" className={`w-full p-2 border ${errors.livestock?.[index]?.count ? 'border-red-500' : 'border-gray-300'} rounded-md`}/></td>
                                                <td><input {...register(`livestock.${index}.rearingPractices`)} placeholder="e.g., Free-range" className={`w-full p-2 border border-gray-300 rounded-md`}/></td>
                                                <td><button type="button" onClick={() => removeLivestock(index)} className="text-red-500 hover:text-red-700 p-2"><FaTrash/></button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <button type="button" onClick={() => appendLivestock({ type: '', count: '', rearingPractices: '' })} className="mt-2 text-sm text-green-600 hover:text-green-800 font-semibold flex items-center"><FaPlus className="mr-1"/> Add Livestock</button>
                        </fieldset>

                        {/* --- Final Buttons --- */}
                        <div className="flex justify-end space-x-4 border-t pt-6 mt-6">
                            <button type="button" onClick={() => navigate(-1)} className="px-6 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">Back</button>
                            <button type="submit" className="px-6 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700">Submit Farmer Profile</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddFarmer;