import React, { useState, useEffect } from 'react';
import { ChevronLeft, MapPin, Phone, Mail, Check, Info, AlertCircle } from "lucide-react-native";



// Type Definitions
interface Course {
  id: string;
  name: string;
  duration: string;
  fee: number; 
  purpose: string;
  content: string[];
}

interface ContactInfo {
  name: string;
  phone: string;
  email: string;
}

// Course Data
const sixMonthCourses: Course[] = [
  {
    id: 'first-aid',
    name: 'First Aid',
    duration: '6 months',
    fee: 1500,
    purpose: 'To provide first aid awareness and basic life support',
    content: [
      'Wounds and bleeding',
      'Burns and fractures',
      'Emergency scene management',
      'Cardio-Pulmonary Resuscitation (CPR)'
    ]
  },
  {
    id: 'sewing',
    name: 'Sewing',
    duration: '6 months',
    fee: 1500,
    purpose: 'To provide alterations and new garment tailoring services',
    content: [
      'Types of stitches',
      'Threading a sewing machine',
      'Sewing buttons, zips, hems and seams',
      'Alterations',
      'Designing and sewing new garments'
    ]
  },
  {
    id: 'landscaping',
    name: 'Landscaping',
    duration: '6 months',
    fee: 1500,
    purpose: 'To provide landscaping services for new and established gardens',
    content: [
      'Indigenous and exotic plants and trees',
      'Fixed structures (fountains, statues, benches, tables, built-in braai)',
      'Balancing of plants and trees in a garden',
      'Aesthetics of plant shapes and colours',
      'Garden layout'
    ]
  },
  {
    id: 'life-skills',
    name: 'Life Skills',
    duration: '6 months',
    fee: 1500,
    purpose: 'To provide skills to navigate basic life necessities',
    content: [
      'Opening a bank account',
      'Basic labour law (know your rights)',
      'Basic reading and writing literacy',
      'Basic numeric literacy'
    ]
  }
];

const sixWeekCourses: Course[] = [
  {
    id: 'child-minding',
    name: 'Child Minding',
    duration: '6 weeks',
    fee: 750,
    purpose: 'To provide basic child and baby care',
    content: [
      'Birth to six-month old baby needs',
      'Seven-month to one year old needs',
      'Toddler needs',
      'Educational toys'
    ]
  },
  {
    id: 'cooking',
    name: 'Cooking',
    duration: '6 weeks',
    fee: 750,
    purpose: 'To prepare and cook nutritious family meals',
    content: [
      'Nutritional requirements for a healthy body',
      'Types of protein, carbohydrates and vegetables',
      'Planning meals',
      'Tasty and nutritious recipes',
      'Preparation and cooking of meals'
    ]
  },
  {
    id: 'garden-maintenance',
    name: 'Garden Maintenance',
    duration: '6 weeks',
    fee: 750,
    purpose: 'To provide basic knowledge of watering, pruning and planting in a domestic garden',
    content: [
      'Water restrictions and the watering requirements of indigenous and exotic plants',
      'Pruning and propagation of plants',
      'Planting techniques for different plant types'
    ]
  }
];

// Discount calculation
const calculateDiscount = (courseCount: number): number => {
  if (courseCount === 2) return 0.05;
  if (courseCount === 3) return 0.10;
  if (courseCount >= 4) return 0.15;
  return 0;
};

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<string>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({ name: '', phone: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('empowering-selection');
    if (saved) {
      const { courses, contact } = JSON.parse(saved);
      setSelectedCourses(courses);
      setContactInfo(contact);
    }
  }, []);

  // Save to localStorage whenever selection or contact changes
  useEffect(() => {
    localStorage.setItem(
      'empowering-selection',
      JSON.stringify({ courses: selectedCourses, contact: contactInfo })
    );
  }, [selectedCourses, contactInfo]);

  // Navigation
  const navigate = (screen: string, course?: Course) => {
    if (course) setSelectedCourse(course);
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  // Course selection
  const toggleCourseSelection = (courseId: string) => {
    setSelectedCourses(prev =>
      prev.includes(courseId) ? prev.filter(id => id !== courseId) : [...prev, courseId]
    );
  };

  // Calculate total
  const calculateTotal = () => {
    const allCourses = [...sixMonthCourses, ...sixWeekCourses];
    const subtotal = selectedCourses.reduce((sum, id) => {
      const course = allCourses.find(c => c.id === id);
      return sum + (course?.fee || 0);
    }, 0);
    const discount = calculateDiscount(selectedCourses.length);
    const discountAmount = subtotal * discount;
    const afterDiscount = subtotal - discountAmount;
    const vat = afterDiscount * 0.15;
    const total = afterDiscount + vat;
    return { subtotal, discount, discountAmount, vat, total };
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!contactInfo.name.trim()) newErrors.name = 'Please enter your full name';
    if (!contactInfo.phone.trim() || !/^\d{10}$/.test(contactInfo.phone))
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    if (!contactInfo.email.trim() || !/\S+@\S+\.\S+/.test(contactInfo.email))
      newErrors.email = 'Please enter a valid email address';
    if (selectedCourses.length === 0)
      newErrors.courses = 'Please select at least one course';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    alert(
      `Thank you, ${contactInfo.name}! A consultant will contact you at ${contactInfo.phone} to discuss your selected courses.`
    );
    setIsSubmitting(false);
    localStorage.removeItem('empowering-selection');
    setSelectedCourses([]);
    setContactInfo({ name: '', phone: '', email: '' });
    navigate('home');
  };

  // Get selected course names
  const getSelectedCourseNames = () => {
    const allCourses = [...sixMonthCourses, ...sixWeekCourses];
    return selectedCourses
      .map(id => allCourses.find(c => c.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  // Render screens
  const renderHome = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="bg-blue-800 text-white p-6 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-2 animate-fade-in">Empowering the Nation</h1>
        <p className="text-blue-100 text-lg">Skills Training for a Better Future</p>
      </div>
      <div className="p-6 max-w-2xl mx-auto">
        <p className="text-gray-700 mb-8 leading-relaxed text-center">
          Established in 2022, we offer affordable skills training in Johannesburg for domestic workers and gardeners to increase employability and income.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => navigate('six-month-summary')}
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-5 px-6 rounded-xl transition transform hover:scale-105 shadow-md"
          >
            Six-Month Courses
          </button>
          <button
            onClick={() => navigate('six-week-summary')}
            className="bg-green-700 hover:bg-green-800 text-white font-bold py-5 px-6 rounded-xl transition transform hover:scale-105 shadow-md"
          >
            Six-Week Short Courses
          </button>
          <button
            onClick={() => navigate('calculate')}
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-5 px-6 rounded-xl transition transform hover:scale-105 shadow-md sm:col-span-2"
          >
            Calculate Total Fees
          </button>
          <button
            onClick={() => navigate('contact')}
            className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-5 px-6 rounded-xl transition transform hover:scale-105 shadow-md sm:col-span-2"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );

  const renderCourseSummary = (courses: Course[], title: string, color: string) => (
    <div className="min-h-screen bg-gray-50">
      <div className={`bg-${color}-800 text-white p-6 text-center`}>
        <h1 className="text-2xl font-bold">{title}</h1>
      </div>
      <div className="p-6 max-w-2xl mx-auto">
        <div className="space-y-4">
          {courses.map(course => (
            <div
              key={course.id}
              onClick={() => navigate('course-detail', course)}
              className="bg-white p-5 rounded-xl shadow-md cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1 border-l-4 border-blue-600"
            >
              <h3 className="text-xl font-bold text-blue-800 mb-2">{course.name}</h3>
              <p className="text-gray-600 mb-1">{course.duration}</p>
              <p className="text-2xl font-bold text-yellow-600">R{course.fee}</p>
            </div>
          ))}
        </div>
        <button
          onClick={() => navigate('home')}
          className="w-full mt-8 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
        >
          <ChevronLeft size={20} /> Back to Home
        </button>
      </div>
    </div>
  );

  const renderCourseDetail = () => {
    if (!selectedCourse) return null;
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="bg-blue-800 text-white p-6 text-center">
          <h1 className="text-3xl font-bold">{selectedCourse.name}</h1>
        </div>
        <div className="p-6 max-w-2xl mx-auto space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
              <Info color="text-blue-600" size={20} /> Duration
            </h3>
            <p className="text-gray-700 text-lg">{selectedCourse.duration}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-blue-800 mb-2">Fee</h3>
            <p className="text-3xl font-bold text-yellow-600">R{selectedCourse.fee}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-blue-800 mb-3">Purpose</h3>
            <p className="text-gray-700 leading-relaxed">{selectedCourse.purpose}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="font-bold text-blue-800 mb-4">Course Content</h3>
            <ul className="space-y-3">
              {selectedCourse.content.map((item, index) => (
                <li key={index} className="text-gray-700 flex items-start gap-2">
                  <Check color="text-green-600 flex-shrink-0 mt-0.5" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            onClick={() =>
              navigate(selectedCourse.duration === '6 months' ? 'six-month-summary' : 'six-week-summary')
            }
            className="w-full bg-gray-700 hover:bg-gray-800 text-white font-semibold py-4 px-6 rounded-lg transition flex items-center justify-center gap-2"
          >
            <ChevronLeft size={20} /> Back
          </button>
        </div>
      </div>
    );
  };

  const renderCalculate = () => {
    const { subtotal, discount, discountAmount, vat, total } = calculateTotal();
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <div className="bg-blue-800 text-white p-6 text-center">
          <h1 className="text-2xl font-bold">Calculate Total Fees</h1>
        </div>
        <div className="p-6 max-w-2xl mx-auto">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Select Your Courses</h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">6 Months</span>
                R1500 each
              </h3>
              {sixMonthCourses.map(course => (
                <label
                  key={course.id}
                  className="flex items-center p-4 bg-white rounded-lg mb-2 cursor-pointer hover:bg-blue-50 transition shadow-sm"
                >
                  <input
                    type="checkbox"
                    checked={selectedCourses.includes(course.id)}
                    onChange={() => toggleCourseSelection(course.id)}
                    className="sr-only"
                  />
                  <div
                    className={`w-6 h-6 border-2 rounded mr-3 flex items-center justify-center transition ${
                      selectedCourses.includes(course.id)
                        ? 'bg-blue-800 border-blue-800'
                        : 'border-blue-600'
                    }`}
                  >
                    {selectedCourses.includes(course.id) && (
                      <Check color="text-white" size={16} />
                    )}
                  </div>
                  <span className="flex-1 text-gray-800 font-medium">
                    {course.name} - R{course.fee}
                  </span>
                </label>
              ))}
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">6 Weeks</span>
                R750 each
              </h3>
              {sixWeekCourses.map(course => (
                <label
                  key={course.id}
                  className="flex items-center p-4 bg-white rounded-lg mb-2 cursor-pointer hover:bg-green-50 transition shadow-sm"
                >
                  <input
                    type="checkbox"
                    checked={selectedCourses.includes(course.id)}
                    onChange={() => toggleCourseSelection(course.id)}
                    className="sr-only"
                  />
                  <div
                    className={`w-6 h-6 border-2 rounded mr-3 flex items-center justify-center transition ${
                      selectedCourses.includes(course.id)
                        ? 'bg-green-800 border-green-800'
                        : 'border-green-600'
                    }`}
                  >
                    {selectedCourses.includes(course.id) && (
                      <Check color="text-white" size={16} />
                    )}
                  </div>
                  <span className="flex-1 text-gray-800 font-medium">
                    {course.name} - R{course.fee}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {selectedCourses.length > 0 && (
            <div className="bg-gradient-to-r from-blue-50 to-yellow-50 p-6 rounded-xl shadow-lg mt-8 border border-blue-200">
              <h3 className="text-xl font-bold text-blue-800 mb-4">Your Quote</h3>
              <div className="space-y-3 text-lg">
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal:</span>
                  <span className="font-semibold">R{subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({(discount * 100).toFixed(0)}%):</span>
                    <span className="font-bold">-R{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-700">After Discount:</span>
                  <span className="font-semibold">R{(subtotal - discountAmount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">VAT (15%):</span>
                  <span className="font-semibold">R{vat.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t-2 border-blue-800 pt-3 mt-3">
                  <span className="text-xl font-bold text-blue-800">Total Due:</span>
                  <span className="text-2xl font-bold text-yellow-600">R{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          <div className="bg-blue-50 p-5 rounded-xl mt-6 text-sm text-gray-700 border border-blue-200">
            <p className="font-semibold mb-2 flex items-center gap-2">
              <Info size={18} color="text-blue-600" /> Discount Rules:
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>2 courses → 5% off</li>
              <li>3 courses → 10% off</li>
              <li>4+ courses → 15% off</li>
            </ul>
          </div>

          <button
            onClick={() => navigate('home')}
            className="w-full mt-8 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-4 px-6 rounded-lg transition flex items-center justify-center gap-2"
          >
            <ChevronLeft size={20} /> Back to Home
          </button>
        </div>
      </div>
    );
  };

  const renderContact = () => {
    const selectedNames = getSelectedCourseNames();
    const { total } = calculateTotal();

    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        <div className="bg-green-800 text-white p-6 text-center">
          <h1 className="text-3xl font-bold">Contact Us</h1>
        </div>
        <div className="p-6 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-green-800 mb-6">Request Information</h2>

          {selectedCourses.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-lg mb-6">
              <p className="font-semibold text-yellow-800 mb-1">Your Selected Courses:</p>
              <p className="text-gray-700">{selectedNames}</p>
              {total > 0 && (
                <p className="mt-2 font-bold text-green-700">Estimated Total: R{total.toFixed(2)}</p>
              )}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <input
                type="text"
                placeholder="Full Name *"
                value={contactInfo.name}
                onChange={e => setContactInfo({ ...contactInfo, name: e.target.value })}
                className={`w-full p-4 border rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.name ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-green-500'
                }`}
              />
              {errors.name && (
                <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle size={16} /> {errors.name}
                </p>
              )}
            </div>

            <div>
              <input
                type="tel"
                placeholder="Phone Number (10 digits) *"
                value={contactInfo.phone}
                onChange={e => setContactInfo({ ...contactInfo, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                maxLength={10}
                className={`w-full p-4 border rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.phone ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-green-500'
                }`}
              />
              {errors.phone && (
                <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle size={16} /> {errors.phone}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                placeholder="Email Address *"
                value={contactInfo.email}
                onChange={e => setContactInfo({ ...contactInfo, email: e.target.value })}
                className={`w-full p-4 border rounded-lg focus:outline-none focus:ring-2 transition ${
                  errors.email ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-green-500'
                }`}
              />
              {errors.email && (
                <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle size={16} /> {errors.email}
                </p>
              )}
            </div>

            {errors.courses && (
              <p className="text-red-600 text-sm flex items-center gap-1">
                <AlertCircle size={16} /> {errors.courses}
              </p>
            )}

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`w-full font-bold py-4 px-6 rounded-lg transition flex items-center justify-center gap-2 ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-yellow-500 hover:bg-yellow-600 text-white'
              }`}
            >
              {isSubmitting ? (
                <>Submitting...</>
              ) : (
                <>Submit Request</>
              )}
            </button>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg mt-10">
            <h3 className="text-xl font-bold text-blue-800 mb-5">Our Training Venues</h3>
            <div className="space-y-4 text-gray-700">
              {['Soweto Community Center', 'Alexandra Skills Hub', 'Roodepoort Training Center'].map(
                (venue, i) => (
                  <p key={i} className="flex items-start gap-3">
                    <MapPin size={22} color="text-green-700 flex-shrink-0 mt-0.5" />
                    <span className="font-medium">{venue}</span>
                  </p>
                )
              )}
              <p className="flex items-center gap-3">
                <Mail size={22} color="text-green-700" />
                <a href="mailto:info@empoweringthenation.co.za" className="text-blue-600 hover:underline">
                  info@empoweringthenation.co.za
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone size={22} color="text-green-700" />
                <a href="tel:+27111234567" className="font-medium">+27 11 123 4567</a>
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('home')}
            className="w-full mt-8 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-4 px-6 rounded-lg transition flex items-center justify-center gap-2"
          >
            <ChevronLeft size={20} /> Back to Home
          </button>
        </div>
      </div>
    );
  };

  // Main render
  return (
    <div className="font-sans text-base">
      {currentScreen === 'home' && renderHome()}
      {currentScreen === 'six-month-summary' && renderCourseSummary(sixMonthCourses, 'Six-Month Courses', 'blue')}
      {currentScreen === 'six-week-summary' && renderCourseSummary(sixWeekCourses, 'Six-Week Short Courses', 'green')}
      {currentScreen === 'course-detail' && renderCourseDetail()}
      {currentScreen === 'calculate' && renderCalculate()}
      {currentScreen === 'contact' && renderContact()}
    </div>
  );
};

export default App;