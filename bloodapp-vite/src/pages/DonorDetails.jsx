import Header from "../components/Header";
import Footer from "../components/Footer";
import "./DonorDetails.css";

function DonorDetails() {
  const donors = [
    { name: "Alice", bloodGroup: "A+", email: "alice@example.com" },
    { name: "Carla Mendes", bloodGroup: "O+", email: "carla.mendes@example.com" },
  { name: "David Liu", bloodGroup: "AB+", email: "david.liu@example.com" },
  { name: "Emily Davis", bloodGroup: "A-", email: "emily.davis@example.com" },
  { name: "Franklin Thomas", bloodGroup: "O-", email: "franklin.thomas@example.com" },
  { name: "Grace Kim", bloodGroup: "B+", email: "grace.kim@example.com" },
  { name: "Hassan Ali", bloodGroup: "AB-", email: "hassan.ali@example.com" },
    { name: "Bob", bloodGroup: "B-", email: "bob@example.com" }
  ];

  const requests = [
    { name: "John", reason: "Surgery", bloodGroup: "A+", units: 2 },
    { name: "Ravi Kumar", reason: "Anemia", bloodGroup: "A+", units: 1 },
  { name: "Linda Green", reason: "Leukemia", bloodGroup: "AB+", units: 4 },
  { name: "Carlos Gomez", reason: "Organ Transplant", bloodGroup: "O+", units: 3 },
  { name: "Mei Lin", reason: "Childbirth", bloodGroup: "A-", units: 2 },
  { name: "John Carter", reason: "Cancer Treatment", bloodGroup: "B-", units: 5 },
  { name: "Anna Petrova", reason: "Emergency", bloodGroup: "AB-", units: 1 },
  { name: "Yusuf Ibrahim", reason: "Surgery", bloodGroup: "A+", units: 2 },
  { name: "Julia Romero", reason: "Trauma", bloodGroup: "O+", units: 3 },
  { name: "Niklas Eriksson", reason: "Dialysis", bloodGroup: "B+", units: 2 },
  { name: "Fatima Noor", reason: "Postpartum Hemorrhage", bloodGroup: "A-", units: 2 },
    { name: "Emma", reason: "Accident", bloodGroup: "O-", units: 3 }
  ];

  return (
    <div className="page">
      <Header />
      <main className="main-content donor-details-page">
        <h2>🩸 Registered Donors</h2>
        <table className="styled-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Blood Group</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {donors.map((donor, index) => (
              <tr key={index}>
                <td>{donor.name}</td>
                <td>{donor.bloodGroup}</td>
                <td>{donor.email}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>📩 Blood Requests</h2>
        <table className="styled-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Reason</th>
              <th>Blood Group</th>
              <th>Units</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req, index) => (
              <tr key={index}>
                <td>{req.name}</td>
                <td>{req.reason}</td>
                <td>{req.bloodGroup}</td>
                <td>{req.units}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
      <Footer />
    </div>
  );
}

export default DonorDetails;
