import { component$, Slot } from '@builder.io/qwik';
import { Link, useLocation } from '@builder.io/qwik-city';

export default component$(() => {
  const loc = useLocation();

  const menuItems = [
    { name: 'Employees', path: '/employees' },
    { name: 'Sites', path: '/sites' },
    { name: 'Devices', path: '/devices' },
  ];

  return (
    <div class="drawer lg:drawer-open bg-base-100">
      <input id="my-drawer-2" type="checkbox" class="drawer-toggle" />
      <div class="drawer-content flex flex-col">
        {/* Navbar */}
        <div class="w-full navbar bg-base-100 shadow-sm z-10">
          <div class="flex-none lg:hidden">
            <label for="my-drawer-2" class="btn btn-square btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="inline-block w-6 h-6 stroke-current"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </label>
          </div>
          <div class="flex-1 px-2 mx-2 text-xl font-bold text-primary">
            {/* Header Title if needed, or breadcrumbs */}
          </div>
          <div class="flex-none hidden lg:block">
            <ul class="menu menu-horizontal">
              {/* Navbar menu content here */}
            </ul>
          </div>
        </div>

        {/* Page Content */}
        <div class="p-6 bg-base-200 min-h-screen">
          <Slot />
        </div>

      </div>
      <div class="drawer-side z-20 shadow-lg">
        <label for="my-drawer-2" class="drawer-overlay"></label>
        <ul class="menu p-4 w-80 min-h-full bg-base-100 text-base-content">
          {/* Sidebar Content */}
          <li class="mb-4">
            <div class="flex items-center gap-2 px-4 py-2 text-2xl font-bold text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 96 96" class="w-20 h-20">
                <rect x="0" y="0" width="96" height="96" fill="transparent"></rect>
                <g transform="translate(31.968000000000004, 53.376000000000005)">
                  <path d="M24.1-21.22L24.1-21.22Q26.78-21.22 28.22-19.34 29.66-17.47 29.66-14.5L29.66-14.5Q29.66-13.58 29.57-12.82L29.57-12.82Q28.75-7.97 25.1-4.22L25.1-4.22Q21.55-0.77 17.28 0.19L17.28 0.19Q15.89 0.48 14.35 0.48L14.35 0.48Q13.1 0.48 13.1 0.58L13.1 0.58 11.57 8.59Q11.42 9.41 10.75 9.94 10.08 10.46 9.12 10.46L9.12 10.46Q8.45 10.37 8.04 9.96 7.63 9.55 7.63 8.88L7.63 8.88Q7.63 8.26 10.27 0.1L10.27 0.1Q10.32 0.05 10.18 0L10.18 0Q10.03-0.05 9.84-0.1L9.84-0.1Q6.62-1.06 4.51-3.36 2.4-5.66 2.4-9.12L2.4-9.12Q2.4-10.08 2.64-11.42L2.64-11.42Q4.03-17.57 7.15-20.69L7.15-20.69 7.78-20.69Q8.78-20.69 8.78-20.3L8.78-20.3Q8.78-20.11 8.4-19.63L8.4-19.63Q6.1-16.94 4.9-12.48L4.9-12.48Q4.46-11.14 4.42-10.08L4.42-10.08Q4.42-8.88 4.66-8.16L4.66-8.16Q5.47-5.52 8.69-4.18L8.69-4.18Q10.42-3.36 11.28-3.36L11.28-3.36 11.38-3.41Q11.66-4.32 12-5.38L12-5.38Q13.3-9.5 14.4-12.14L14.4-12.14Q16.66-17.28 19.25-19.39L19.25-19.39Q21.46-21.22 24.1-21.22ZM27.55-13.34L27.55-13.34Q27.55-15.41 26.4-16.56 25.25-17.71 23.33-17.71L23.33-17.71Q20.98-17.71 18.91-15.79 16.85-13.87 15.5-10.46L15.5-10.46Q14.83-8.83 14.16-5.23L14.16-5.23 13.73-3.07Q14.4-2.98 14.69-2.98L14.69-2.98Q20.59-2.98 24.62-7.01L24.62-7.01Q26.88-9.26 27.46-12L27.46-12Q27.55-12.34 27.55-13.34Z" fill="currentColor"></path>
                </g>
              </svg>
              <span>Filax</span>
            </div>
          </li>

          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.path}
                class={{ 'active': loc.url.pathname.startsWith(item.path) }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
});
