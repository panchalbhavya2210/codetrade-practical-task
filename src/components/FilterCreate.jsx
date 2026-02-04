import React from 'react'

export default function FilterCreate(
    {
        users,
        department,
        role,
        onDepartmentChange,
        onRoleChange
    }
) {
    const extractedDepartments = [...new Set(users.users?.map(userDep => userDep.company.department))]
    const extractedRols = [...new Set(users.users?.map(userRole => userRole?.role))]

    return (
        <div className='filter'>
            {extractedDepartments && extractedRols && (
                <>
                    <div className="department">
                        Department:
                        <select onChange={e => onDepartmentChange(e.target.value)} value={department}>
                            <option value="">Clear Filter</option>
                            {extractedDepartments?.map(dep => (
                                <option value={dep} key={dep}>{dep}</option>
                            ))}
                        </select>
                    </div>
                    <div className="role">
                        Role:
                        <select onChange={e => onRoleChange(e.target.value)} value={role}>
                            <option value="">Clear Filter</option>
                            {extractedRols?.map(roleFilter => (
                                <option value={roleFilter} key={roleFilter}>{roleFilter}</option>
                            ))}
                        </select>
                    </div>
                </>
            )}
        </div>
    )
}
