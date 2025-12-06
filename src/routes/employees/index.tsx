import { component$ } from '@builder.io/qwik';

export default component$(() => {
    const employees = [
        { id: 1, name: 'Hart Hagerty', role: 'Desktop Support Technician', country: 'United States', status: 'Active', avatar: 'https://reqres.in/img/faces/1-image.jpg' },
        { id: 2, name: 'Brice Swyre', role: 'Tax Accountant', country: 'China', status: 'Pending', avatar: 'https://reqres.in/img/faces/2-image.jpg' },
        { id: 3, name: 'Marjy Ferencz', role: 'Office Assistant I', country: 'Russia', status: 'Active', avatar: 'https://reqres.in/img/faces/3-image.jpg' },
        { id: 4, name: 'Yancy Tear', role: 'Community Outreach Specialist', country: 'Brazil', status: 'Inactive', avatar: 'https://reqres.in/img/faces/4-image.jpg' },
        { id: 5, name: 'Irma Vasilik', role: 'Editor', country: 'Poland', status: 'Active', avatar: 'https://reqres.in/img/faces/5-image.jpg' },
    ];

    return (
        <div class="w-full">
            <div class="flex justify-between items-center mb-6">
                <h1 class="text-2xl font-bold">Employees</h1>
                <button class="btn btn-primary btn-sm">Add Employee</button>
            </div>

            <div class="overflow-x-auto bg-base-100 shadow-xl rounded-box">
                <table class="table w-full">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Job</th>
                            <th>Country</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((employee) => (
                            <tr key={employee.id}>
                                <td>
                                    <div class="flex items-center space-x-3">
                                        <div class="avatar">
                                            <div class="mask mask-squircle w-12 h-12">
                                                <img src={employee.avatar} alt="Avatar" width={48} height={48} />
                                            </div>
                                        </div>
                                        <div>
                                            <div class="font-bold">{employee.name}</div>
                                            <div class="text-sm opacity-50">{employee.country}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    {employee.role}
                                    <br />
                                    <span class="badge badge-ghost badge-sm">IT</span>
                                </td>
                                <td>{employee.country}</td>
                                <td>
                                    <div class={`badge ${employee.status === 'Active' ? 'badge-success' : employee.status === 'Pending' ? 'badge-warning' : 'badge-error'} gap-2`}>
                                        {employee.status}
                                    </div>
                                </td>
                                <th>
                                    <button class="btn btn-ghost btn-xs">details</button>
                                </th>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
});
