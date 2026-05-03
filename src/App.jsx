import { useState, useEffect } from "react";

/*
 Warm-up

Q: What makes a component reusable?
A: Generic props and no hard-coded values.

Q: Why avoid hard-coded values?
A: So the component can be reused in different contexts.

Q: How remove item from array?
A: filter()
*/

// Reusable component (Step 1,2,3)
const InputWithLabel = ({ id, value, onInputChange, type = "text", children }) => (
  <div>
    <label htmlFor={id}>{children}</label>
    <input
      id={id}
      type={type}
      value={value}
      onChange={(event) => onInputChange(event.target.value)}
    />
  </div>
);

// Item
const Item = ({ story, onRemoveItem }) => (
  <div>
    <h3>
      <a href={story.url} target="_blank" rel="noreferrer">
        {story.title}
      </a>
    </h3>
    <p>Author: {story.author}</p>
    <span>Points: {story.points} | </span>
    <span>Comments: {story.num_comments}</span>

    {/* Step 11 */}
    <button onClick={() => onRemoveItem(story.objectID)}>Delete</button>
  </div>
);

// List
const List = ({ stories, onRemoveItem }) => (
  <div>
    {stories.map((story) => (
      <Item key={story.objectID} story={story} onRemoveItem={onRemoveItem} />
    ))}
  </div>
);

const Header = () => <h1>🚀 Hacker News App</h1>;

const App = () => {
  // Step 6
  const initialStories = [
    {
      objectID: "1",
      title: "React Docs",
      url: "https://react.dev",
      author: "Dan",
      points: 150,
      num_comments: 40,
    },
    {
      objectID: "2",
      title: "Vite Tool",
      url: "https://vitejs.dev",
      author: "Evan",
      points: 120,
      num_comments: 25,
    },
  ];

  // Step 7
  const [stories, setStories] = useState(initialStories);

  const getInitialSearch = () => {
    const saved = localStorage.getItem("search");
    return saved ? saved : "";
  };

  const [searchTerm, setSearchTerm] = useState(getInitialSearch);

  useEffect(() => {
    localStorage.setItem("search", searchTerm);
  }, [searchTerm]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  // Step 8 – remove handler
  const handleRemove = (id) => {
    const newStories = stories.filter((story) => story.objectID !== id);
    setStories(newStories);
  };

  // filtering
  const filteredStories = stories.filter((story) =>
    story.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header />

      {/* Step 4 – composition */}
      <InputWithLabel
        id="search"
        value={searchTerm}
        onInputChange={handleSearch}
      >
        <strong>Search:</strong>
      </InputWithLabel>

      {/* Step 9 */}
      <List stories={filteredStories} onRemoveItem={handleRemove} />
    </div>
  );
};

export default App;

/*
🧠 ANSWERS

Step 1:
Q: Why generic names?
A: Makes component reusable anywhere.

----------------------------------

Step 2:
Q: Why input type?
A: Defines behavior (text, password, email).

----------------------------------

Step 3:
Q: What is children?
A: Content passed between component tags.

Q: Why flexible?
A: Allows custom content.

----------------------------------

Step 6:
Q: Why separate initialStories?
A: To keep original data separate from state.

----------------------------------

Step 8:
Q: Which method?
A: filter()

----------------------------------

Step 10:
Q: Why pass through components?
A: To reach the component that needs it.

----------------------------------

Step 11:
Q: What argument?
A: objectID

----------------------------------

Step 13:

Q: Reusable component?
A: Uses props, no hard-coded values.

Q: Component composition?
A: Using children to pass content.

Q: Why pass handlers down?
A: To allow child components to trigger changes.
*/