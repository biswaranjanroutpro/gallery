import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=20`,
    );
    setUserData(response.data);
  };

  let printUserData = (
    <h3 className="absolute top-1/2 left-1/2 -translate-1/2 text-2xl font-semibold text-gray-300">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map((element, idx) => {
      return (
        <div key={idx}>
          <a href={element.url} target="_blank">
            <div className="h-40 w-44 overflow-hidden rounded-xl">
              <img
                className="h-full w-full object-cover"
                src={element.download_url}
              />
            </div>
            <h2 className="text-lg font-bold">{element.author}</h2>
          </a>
        </div>
      );
    });
  }

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="h-screen overflow-auto bg-black p-4 text-white">
      <div className="flex h-[82%] flex-wrap gap-4 p-2">{printUserData}</div>
      <div className="flex items-center justify-center gap-6 p-4">
        <button
          style={{
            opacity: index === 1 ? 0.6 : 1,
            cursor: index === 1 ? "not-allowed" : "pointer",
          }}
          onClick={() => {
            if (index > 1) {
              setUserData([]);
              setIndex(index - 1);
            }
          }}
          className="cursor-pointer rounded bg-amber-400 px-4 py-4 text-sm font-semibold text-black active:scale-95"
        >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button
          onClick={() => {
            setUserData([]);
            setIndex(index + 1);
          }}
          className="cursor-pointer rounded bg-amber-400 px-4 py-4 text-sm font-semibold text-black active:scale-95"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
