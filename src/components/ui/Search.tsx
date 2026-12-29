type SearchProps = {
  value: string;
  onChange: (value: string) => void;
  onSearch?: () => void;
  placeholder?: string;
};

function Search({
  value,
  onChange,
  onSearch,
  placeholder = "Search here",
}: SearchProps) {
  return (
    <div className="w-fit rounded border-2 border-gray-500 dark:border-gray-300">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch?.();
        }}
        role="search"
      >
        <input
          type="search"
          name="search"
          value={value}
          placeholder={placeholder}
          aria-label={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-100 pl-2 focus-visible:outline-2 dark:text-blue-200"
        />

         {onSearch && (
          <button type="submit" aria-label="Submit search">
            🔎
          </button>
        )} 
      </form>
    </div>
  );
}

export default Search;
