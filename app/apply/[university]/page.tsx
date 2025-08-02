'use client';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "../../components/ui/dialog";

export default function ApplyFormPage() {
  const { university } = useParams();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: 'Online MBA',
    university: Array.isArray(university) ? university[0] : university,
  });

  console.log(university);

  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setShowSuccessPopup(true);
    }, 500);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Apply for {decodeURIComponent(Array.isArray(university) ? university[0] : university)}
        </h1>

        <input
          type="text"
          name="university"
          value={decodeURIComponent(Array.isArray(university) ? university[0] : university)}
          readOnly
          className="w-full px-3 py-2 mb-3 border rounded-lg bg-gray-100"
        />

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Course</label>
            <input
              type="text"
              name="course"
              value={formData.course}
              readOnly
              className="w-full px-3 py-2 border rounded-lg bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">University</label>
            <input
              type="text"
              name="university"
              value={decodeURIComponent(Array.isArray(university) ? university[0] : university)}
              readOnly
              className="w-full px-3 py-2 border rounded-lg bg-gray-100"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Submit Application
          </button>
        </form>
      </div>

      <Dialog open={showSuccessPopup} onOpenChange={setShowSuccessPopup}>
        <DialogContent className="sm:max-w-md bg-white rounded-lg shadow-lg text-center">
          <DialogHeader className="flex flex-col items-center">
            <img
              src="https://plus.unsplash.com/premium_photo-1683842190248-5530320b8cab?q=80&w=2884&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Success"
              className="w-24 h-24 mb-4 rounded-full object-cover"
            />
            <DialogTitle className="text-2xl font-bold text-green-600">🎉 Congrats!</DialogTitle>
            <DialogDescription className="text-gray-700 mt-2">
              Your application has been submitted successfully. Our team will contact you soon.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <button
              onClick={() => {
                setShowSuccessPopup(false);
                router.push('/');
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              OK
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
