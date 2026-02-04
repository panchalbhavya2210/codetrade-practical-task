
function UsersTable({ users }) {
    if (!users) return null;
    return (
        <table >
            <thead>
                <tr>
                    <td>Full Name</td>
                    <td>Age</td>
                    <td>Department</td>
                    <td>Company Name</td>
                    <td>Role</td>
                </tr>
            </thead>
            <tbody>
                {users?.length > 0 ? (
                    <>
                        {users?.map(userData => (
                            <tr key={userData.id}>
                                <td>{userData?.firstName} {userData?.lastName}</td>
                                <td>{userData?.age}</td>
                                <td>{userData?.company?.department}</td>
                                <td>{userData?.company?.name}</td>
                                <td>{userData?.role}</td>
                            </tr>
                        ))}
                    </>
                ) : (
                    <tr>
                        <td>No Data Found</td>
                    </tr>
                )}
            </tbody>
        </table>
    )
}

export default UsersTable   