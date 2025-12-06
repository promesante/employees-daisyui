import { component$ } from '@builder.io/qwik';

export default component$(() => {
    const devices = [
        { id: 1, name: 'MacBook Pro 16"', type: 'Laptop', serial: 'C02XYZ123', status: 'Assigned', user: 'Hart Hagerty' },
        { id: 2, name: 'Dell XPS 13', type: 'Laptop', serial: 'DL123456', status: 'Available', user: '-' },
        { id: 3, name: 'iPhone 13', type: 'Mobile', serial: 'IMEI998877', status: 'Assigned', user: 'Marjy Ferencz' },
        { id: 4, name: 'iPad Air', type: 'Tablet', serial: 'IP445566', status: 'Repair', user: '-' },
        { id: 5, name: 'ThinkPad X1', type: 'Laptop', serial: 'TP778899', status: 'Available', user: '-' },
        { id: 6, name: 'Samsung Galaxy S21', type: 'Mobile', serial: 'SG554433', status: 'Assigned', user: 'Yancy Tear' },
    ];

    return (
        <div class="w-full">
            <div class="flex justify-between items-center mb-6">
                <h1 class="text-2xl font-bold">Devices</h1>
                <button class="btn btn-primary btn-sm">Add Device</button>
            </div>

            <div class="overflow-x-auto bg-base-100 shadow-xl rounded-box">
                <table class="table w-full">
                    <thead>
                        <tr>
                            <th>Device Name</th>
                            <th>Type</th>
                            <th>Serial Number</th>
                            <th>Assigned To</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {devices.map((device) => (
                            <tr key={device.id}>
                                <td>
                                    <div class="font-bold">{device.name}</div>
                                </td>
                                <td>
                                    <span class="badge badge-ghost badge-sm">{device.type}</span>
                                </td>
                                <td class="font-mono text-xs">{device.serial}</td>
                                <td>{device.user}</td>
                                <td>
                                    <div class={`badge ${device.status === 'Available' ? 'badge-success' : device.status === 'Assigned' ? 'badge-info' : 'badge-warning'} gap-2`}>
                                        {device.status}
                                    </div>
                                </td>
                                <td>
                                    <button class="btn btn-ghost btn-xs">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
});
