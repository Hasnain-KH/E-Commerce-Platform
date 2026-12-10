function EmptyState({
  title = 'The collection is taking shape',
  message = 'Our fragrances will be here soon. Please check back in a little while.',
}) {
  return (
    <div className="mx-auto flex min-h-[280px] max-w-lg flex-col items-center justify-center border border-dashed border-[#d8cebd] bg-white/40 px-6 py-14 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#c4ae8c] text-[#927957]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3.2c.9 2.4 2.5 4 4.9 4.9-2.4.9-4 2.5-4.9 4.9-.9-2.4-2.5-4-4.9-4.9 2.4-.9 4-2.5 4.9-4.9ZM18.5 14.2c.5 1.4 1.4 2.3 2.8 2.8-1.4.5-2.3 1.4-2.8 2.8-.5-1.4-1.4-2.3-2.8-2.8 1.4-.5 2.3-1.4 2.8-2.8Z"
          />
        </svg>
      </div>
      <h3 className="font-serif text-2xl text-ink">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-muted">{message}</p>
    </div>
  );
}

export default EmptyState;
