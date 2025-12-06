import { component$ } from '@builder.io/qwik';

export default component$(() => {
    const sites = [
        { id: 1, name: 'Headquarters', location: 'San Francisco, CA', manager: 'Alice Smith', status: 'Operational' },
        { id: 2, name: 'East Coast Hub', location: 'New York, NY', manager: 'Bob Jones', status: 'Maintenance' },
        { id: 3, name: 'European Office', location: 'London, UK', manager: 'Charlie Brown', status: 'Operational' },
        { id: 4, name: 'Asia Pacific', location: 'Tokyo, Japan', manager: 'David Lee', status: 'Closed' },
        { id: 5, name: 'Austin Branch', location: 'Austin, TX', manager: 'Eve White', status: 'Operational' },
        { id: 6, name: 'Berlin Outpost', location: 'Berlin, DE', manager: 'Frank Black', status: 'Operational' },
    ];

    return (
        <div class="w-full">
            <div class="flex justify-between items-center mb-6">
                <h1 class="text-2xl font-bold">Sites</h1>
                <button class="btn btn-primary btn-sm">Add Site</button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sites.map((site) => (
                    <div key={site.id} class="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
                        <div class="card-body">
                            <div class="flex justify-between items-start">
                                <h2 class="card-title">{site.name}</h2>
                                <div class={`badge ${site.status === 'Operational' ? 'badge-success' : site.status === 'Maintenance' ? 'badge-warning' : 'badge-error'} badge-sm`}>
                                    {site.status}
                                </div>
                            </div>
                            <p class="text-gray-500">{site.location}</p>
                            <div class="divider my-2"></div>
                            <div class="flex justify-between items-center">
                                <div class="text-xs text-gray-400">Manager: <span class="text-base-content font-medium">{site.manager}</span></div>
                                <button class="btn btn-ghost btn-xs">Details</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
});
