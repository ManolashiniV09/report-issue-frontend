import { Upload, MapPin, Camera, AlertCircle } from "lucide-react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useState, useRef } from "react";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function ReportCivicIssue() {
  const fileInputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [position, setPosition] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const handleFileClick = () => fileInputRef.current.click();
  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files).slice(0, 4));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      issueTitle: e.target.issueTitle.value,
      issueType: e.target.issueType.value,
      priorityLevel: e.target.priorityLevel.value,
      address: e.target.address.value,
      landmark: e.target.landmark.value,
      description: e.target.description.value,
      location: position,
      images: selectedFiles.map((file) => URL.createObjectURL(file)),
      submittedAt: new Date().toISOString(),
    };
    const existingReports = JSON.parse(localStorage.getItem("civicReports")) || [];
    existingReports.push(formData);
    localStorage.setItem("civicReports", JSON.stringify(existingReports));
    console.log("Submitted Report:", formData);
    setSuccessMessage("✅ Report submitted successfully!");
    e.target.reset();
    setSelectedFiles([]);
    setPosition(null);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="min-h-screen bg-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="relative w-full px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center md:justify-between gap-2 md:gap-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍃</span>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-800">CleanStreet</h1>
              <p className="text-xs sm:text-sm text-green-600">Smart Civic Engagement</p>
            </div>
          </div>

          {/* Centered nav for tablets/desktops, stacked for mobile */}
          <nav className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-gray-700 font-medium text-sm sm:text-base md:absolute md:left-1/2 md:-translate-x-1/2">
            <a href="#" className="hover:text-green-700">Dashboard</a>
            <a href="#" className="text-green-700">Report Issue</a>
            <a href="#" className="hover:text-green-700">View Complaints</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-800">
          Report a Civic Issue
        </h2>
        <p className="text-center text-gray-600 mt-1 text-sm sm:text-base">
          Help us improve your community by reporting local issues
        </p>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-4 sm:p-6 mt-6 space-y-6">
          {/* Upload Photos */}
          <section>
            <div className="flex items-center gap-2 font-semibold text-gray-700 mb-2">
              <Camera className="w-5 h-5 text-green-600" />
              Upload Photos
            </div>
            <div
              onClick={handleFileClick}
              className="border-2 border-dashed rounded-xl p-4 sm:p-6 text-center cursor-pointer hover:bg-green-50"
            >
              <Upload className="mx-auto text-gray-400 mb-2" />
              <p className="text-gray-500 text-sm sm:text-base">Add Photo</p>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Upload up to 4 photos showing the issue clearly
              </p>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              multiple
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            {selectedFiles.length > 0 && (
              <div className="mt-4 flex gap-2 flex-wrap justify-center">
                {selectedFiles.map((file, index) => (
                  <img
                    key={index}
                    src={URL.createObjectURL(file)}
                    alt={`preview ${index}`}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-md"
                  />
                ))}
              </div>
            )}
          </section>

          {/* Issue Details */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 font-semibold text-gray-700">
              <AlertCircle className="w-5 h-5 text-green-600" />
              Issue Details
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label htmlFor="issueTitle" className="mb-1 font-medium text-gray-700">Issue Title *</label>
                <input id="issueTitle" type="text" className="input" placeholder="Ex: Large Garbage" required />
              </div>
              <div className="flex flex-col">
                <label htmlFor="issueType" className="mb-1 font-medium text-gray-700">Issue Type *</label>
                <select id="issueType" className="input" required>
                  <option value="">Select Issue Type</option>
                  <option>Garbage</option>
                  <option>Road Damage</option>
                  <option>Water Leakage</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label htmlFor="priorityLevel" className="mb-1 font-medium text-gray-700">Priority Level *</label>
                <select id="priorityLevel" className="input" required>
                  <option value="">Select Priority Level</option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label htmlFor="address" className="mb-1 font-medium text-gray-700">Address</label>
                <input id="address" type="text" className="input" placeholder="Enter Street Address" />
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="landmark" className="mb-1 font-medium text-gray-700">Nearby Landmark (Optional)</label>
              <input id="landmark" type="text" className="input" placeholder="Ex: Near City Hall" />
            </div>

            <div className="flex flex-col">
              <label htmlFor="description" className="mb-1 font-medium text-gray-700">Description</label>
              <textarea id="description" rows="4" className="input" placeholder="Describe the issue in detail" />
            </div>
          </section>

          {/* Map */}
          <section>
            <div className="flex items-center gap-2 font-semibold text-gray-700 mb-2">
              <MapPin className="w-5 h-5 text-green-600" />
              Location on Map
            </div>
            <div className="h-64 sm:h-72 md:h-80 w-full rounded-xl overflow-hidden">
              <MapContainer center={[20.5937, 78.9629]} zoom={5} className="w-full h-full">
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                />
                <MapMarker position={position} setPosition={setPosition} />
              </MapContainer>
            </div>
          </section>

          {/* Submit */}
          <button type="submit" className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold">
            Submit Report
          </button>

          {successMessage && <p className="text-green-700 font-semibold text-center mt-2">{successMessage}</p>}

          {/* Tips Section */}
          <div className="border border-dashed rounded-xl p-4 sm:p-6 bg-green-50 text-sm sm:text-base text-gray-600 mt-6">
            <p className="font-semibold mb-2">Tips for better reporting</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Include clear photos from multiple angles</li>
              <li>Provide accurate location details</li>
              <li>Describe the severity and impact of the issue</li>
            </ul>
          </div>

          <p className="text-xs sm:text-sm text-center text-gray-400 mt-2">
            Your privacy is protected. All reports are reviewed by our moderation team.
          </p>
        </form>
      </main>
    </div>
  );
}

// Map Marker Component
function MapMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });
  return position ? <Marker position={position}></Marker> : null;
}
