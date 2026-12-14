import { useState } from "react";

function Search() {
  const [search, setSearch] = useState("");

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const clickHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("first");
  };

  const deletehandler = () => {
    setSearch("");
  };

  return (
    <div
      className=" border-2 border-gray-500 dark:border-gray-300
w-fit rounded"
    >
      <form onSubmit={clickHandler}>
        <input
          type="saerch"
          name="search"
          value={search}
          placeholder="Search here"
          onChange={changeHandler}
          className="outline-none"
        />
        <button onClick={deletehandler} type="button">
          ❌
        </button>
        <button type="submit">🔎</button>
      </form>
    </div>
  );
}

export default Search;
