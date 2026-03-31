import { useEffect, useState } from "react";
import img from "./img/img1.jpg"
function App() {
  const image = [
    {
      id: 1,
      src: "https://picsum.photos/400/500?random=1",
      tags: ["#nature", "#forest", "#green"],
    },
    {
      id: 2,
      src: "https://picsum.photos/400/280?random=2",
      tags: ["#nature", "#sunset", "#sky"],
    },
    {
      id: 3,
      src: "https://picsum.photos/400/350?random=3",
      tags: ["#nature", "#mountain", "#travel"],
    },
    {
      id: 4,
      src: "https://picsum.photos/400/450?random=4",
      tags: ["#nature", "#river", "#peaceful"],
    },
    {
      id: 5,
      src: "https://picsum.photos/400/300?random=5",
      tags: ["#nature", "#flower", "#spring"],
    },
    {
      id: 6,
      src: "https://picsum.photos/400/400?random=6",
      tags: ["#home", "#interior", "#living"],
    },
    {
      id: 7,
      src: "https://picsum.photos/400/260?random=7",
      tags: ["#home", "#bedroom", "#cozy"],
    },
    {
      id: 8,
      src: "https://picsum.photos/400/480?random=8",
      tags: ["#home", "#kitchen", "#modern"],
    },
    {
      id: 9,
      src: "https://picsum.photos/400/320?random=9",
      tags: ["#home", "#decoration", "#minimal"],
    },
    {
      id: 10,
      src: "https://picsum.photos/400/370?random=10",
      tags: ["#home", "#garden", "#outdoor"],
    },
    {
      id: 11,
      src: "https://picsum.photos/400/430?random=11",
      tags: ["#food", "#cooking", "#delicious"],
    },
    {
      id: 12,
      src: "https://picsum.photos/400/290?random=12",
      tags: ["#food", "#cafe", "#coffee"],
    },
    {
      id: 13,
      src: "https://picsum.photos/400/510?random=13",
      tags: ["#food", "#dessert", "#sweet"],
    },
    {
      id: 14,
      src: "https://picsum.photos/400/340?random=14",
      tags: ["#food", "#healthy", "#salad"],
    },
    {
      id: 15,
      src: "https://picsum.photos/400/460?random=15",
      tags: ["#food", "#breakfast", "#morning"],
    },
    {
      id: 16,
      src: "https://picsum.photos/400/300?random=16",
      tags: ["#travel", "#city", "#street"],
    },
    {
      id: 17,
      src: "https://picsum.photos/400/420?random=17",
      tags: ["#travel", "#beach", "#ocean"],
    },
    {
      id: 18,
      src: "https://picsum.photos/400/270?random=18",
      tags: ["#travel", "#architecture", "#building"],
    },
    {
      id: 19,
      src: "https://picsum.photos/400/390?random=19",
      tags: ["#travel", "#culture", "#asia"],
    },
    {
      id: 20,
      src: "https://picsum.photos/400/490?random=20",
      tags: ["#travel", "#adventure", "#explore"],
    },
    {
      id: 21,
      src: "https://picsum.photos/400/310?random=21",
      tags: ["#animals", "#cat", "#cute"],
    },
    {
      id: 22,
      src: "https://picsum.photos/400/440?random=22",
      tags: ["#animals", "#dog", "#pet"],
    },
    {
      id: 23,
      src: "https://picsum.photos/400/360?random=23",
      tags: ["#animals", "#bird", "#wildlife"],
    },
    {
      id: 24,
      src: "https://picsum.photos/400/520?random=24",
      tags: ["#animals", "#ocean", "#fish"],
    },
    {
      id: 25,
      src: "https://picsum.photos/400/285?random=25",
      tags: ["#animals", "#forest", "#wild"],
    },
    {
      id: 26,
      src: "https://picsum.photos/400/470?random=26",
      tags: ["#fashion", "#style", "#outfit"],
    },
    {
      id: 27,
      src: "https://picsum.photos/400/330?random=27",
      tags: ["#fashion", "#minimal", "#white"],
    },
    {
      id: 28,
      src: "https://picsum.photos/400/410?random=28",
      tags: ["#fashion", "#street", "#urban"],
    },
    {
      id: 29,
      src: "https://picsum.photos/400/265?random=29",
      tags: ["#fashion", "#vintage", "#retro"],
    },
    {
      id: 30,
      src: "https://picsum.photos/400/500?random=30",
      tags: ["#fashion", "#modern", "#trendy"],
    },];
  const tagrol = [
    { tag: "#nature" },
    { tag: "#forest" },
    { tag: "#sunset" },
    { tag: "#mountain" },
    { tag: "#river" },
    { tag: "#flower" },
    { tag: "#home" },
    { tag: "#interior" },
    { tag: "#bedroom" },
    { tag: "#kitchen" },
    { tag: "#decoration" },
    { tag: "#garden" },
    { tag: "#food" },
    { tag: "#cooking" },
    { tag: "#cafe" },
    { tag: "#dessert" },
    { tag: "#healthy" },
    { tag: "#breakfast" },
    { tag: "#travel" },
    { tag: "#city" },
    { tag: "#beach" },
    { tag: "#architecture" },
    { tag: "#culture" },
    { tag: "#adventure" },
    { tag: "#animals" },
    { tag: "#cat" },
    { tag: "#dog" },
    { tag: "#bird" },
    { tag: "#ocean" },
    { tag: "#fashion" },
    { tag: "#style" },
    { tag: "#minimal" },
    { tag: "#street" },
    { tag: "#vintage" },
    { tag: "#modern" },
  ]

  const [page, setpage] = useState(2)
  const [search, setsearch] = useState("")
  const pagetag = 3;
  useEffect(() => {
    const imgload = () => {
      if (window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 100) {
        setpage((i) => i + 1)
      }
    }
    window.addEventListener("scroll", imgload)
    return () => window.removeEventListener("scroll", imgload);
  }, [])

  return (
    <div>
      <>
        <div className="w-full sticky top-0 shadow-gray-500 shadow-2xl relative mb-5 items-center bg-amber-100 flex row">
          <img className="w-20 h-20" src={img} alt="logo" />
          <input value={search} onChange={(e) => setsearch(e.target.value)} className=" rounded-2xl top-0 border-2 h-10 m-2 w-100 pl-3" type="text" placeholder="ค้นหา" />
        </div>
        <div className="items-center m-2 flex flex-wrap w-full">
          {tagrol.map((item, index) => (
            <div key={index} onClick={() => setsearch(search == item.tag ? "" : item.tag)}
              className={`flex px-3 py-1 m-1 justify-center rounded-2xl cursor-pointer ${search === item.tag ? "bg-blue-500 text-white" : "bg-gray-200 hover:bg-blue-500 hover:text-white" }`}>
              {item.tag}
            </div>
          ))}
        </div>
        {!search ? (
          <div className="columns-1 sm:columns-2 lg:columns-4 m-1">
            {image.slice(0, page * pagetag).map((item) => (
              <div key={item.id} className="break-inside-avoid">
                <img className="w-auto" src={item.src} />
              </div>
            ))}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-4 m-1">
            {image
              .filter((item) =>
                item.tags.some((tag) =>
                  tag.toLocaleLowerCase().includes(search.toLocaleLowerCase())
                )
              )
              .map((item) => (
                <div key={item.id} className="break-inside-avoid">
                  <img className="w-auto" src={item.src} />
                </div>
              ))}
          </div>
        )}
      </>
    </div>
  )
}
export default App