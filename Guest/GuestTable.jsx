export default function GuestTable(props) {
    return(
        <div>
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
                        onClick={()=> props.handleSelect(guest.id)}>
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