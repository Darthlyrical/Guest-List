export default function GuestDetails({ guest, back }) {
  if (!guest) return <p>Select a guest.</p>;

  const { name, email, phone, bio, job } = guest;

  return (
    <div>
      <h2>{name} Details</h2>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
      <p>Bio: {bio}</p>
      <p>Job: {job}</p>
      <button onClick={back}>Back</button>
    </div>
  );
}
