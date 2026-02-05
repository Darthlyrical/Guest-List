export default function GuestTable(props) {
    return(
        <div>
            <h2>Guest List</h2>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>

                <tbody>
                    {props.guests.map((guest) => (
                        <tr 
                        key={guest.id}
                        onClick={()=> props.onSelect(guest.id)}>
                            <td>{guest.name}</td>
                            <td>{guest.email}</td>
                            <td>{guest.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}