const shapes = {
  grid:'<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.7"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.7"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.7"/><rect x="14" y="14" width="6.5" height="6.5" rx="1.7"/>',
  heart:'<path d="M20.5 4.9a5.3 5.3 0 0 0-7.5 0L12 6l-1.1-1.1a5.3 5.3 0 0 0-7.5 7.5L12 21l8.5-8.6a5.3 5.3 0 0 0 0-7.5Z"/>',
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  calendar:'<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M4 10h16m-12 5h2m4 0h2"/>',
  user:'<circle cx="12" cy="7.7" r="3.6"/><path d="M4.6 20v-1a7.4 7.4 0 0 1 14.8 0v1"/>',
  pin:'<path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 0 1 14 0Z"/><circle cx="12" cy="9" r="2.3"/>',
  phone:'<path d="M5.2 3.5h3l1.5 4.3-2.2 2c1.4 3 3.8 5.4 6.7 6.7l2-2.2 4.3 1.5v3a1.8 1.8 0 0 1-2 1.8C10.7 20 4 13.3 3.4 5.5a1.8 1.8 0 0 1 1.8-2Z"/>',
  chevron:'<path d="m14.5 5.5-6 6.5 6 6.5"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>', check:'<path d="m4.5 12 5 5 10-10"/>',
  diamond:'<path d="M3 9 7 4h10l4 5-9 12L3 9Zm0 0h18m-10-5L8.5 9 12 21l3.5-12L13 4"/>',
  cube:'<path d="m12 2.8 8.3 4.7v9L12 21.3l-8.3-4.8v-9L12 2.8Zm0 9.5 8.3-4.8M12 12.3 3.7 7.5m8.3 4.8v9"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5V12l3.8 2.2"/>', ring:'<circle cx="12" cy="14.5" r="6.3"/><path d="m9 6.7 3-4 3 4-3 2-3-2Z"/>',
  spark:'<path d="M12 2c1.1 6.9 3.1 8.9 10 10-6.9 1.1-8.9 3.1-10 10C10.9 15.1 8.9 13.1 2 12c6.9-1.1 8.9-3.1 10-10Z"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.7 4.7"/>', sliders:'<path d="M4 7h6m4 0h6M4 17h11m4 0h1"/><circle cx="12" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',
  receipt:'<path d="M6 3h12v18l-3-1.7-3 1.7-3-1.7L6 21V3Zm3 5h6m-6 4h6"/>', shield:'<path d="m12 2 8 3v6c0 5-5 9-8 11-3-2-8-6-8-11V5l8-3Z"/><path d="m8.5 11.5 2.5 2.5 4.7-5"/>',
  bag:'<path d="M4 8h16l-1 13H5L4 8Zm4 1V7a4 4 0 1 1 8 0v2"/>', back:'<path d="m10 5 7 7-7 7m7-7H3"/>', leaf:'<path d="M3 20c1-8 4-16 17-17 1 11-5 16-14 15m-3 2L15 9"/>'
};
export function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] || shapes.diamond}</svg>`;
}
