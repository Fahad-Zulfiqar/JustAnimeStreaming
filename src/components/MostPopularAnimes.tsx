import useMostPopularAnimes from "../hooks/useMostPopularAnimes";

const MostPopularAnimes = () => {
  const { data } = useMostPopularAnimes();
  return (
    <section className="glass-effect p-4 rounded-md">
      <div className="">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Most Popular</h2>
        </div>
      </div>

      <div className="mt-2">
        <ul>
          {data?.data.mostPopularAnimes.map((TopAnime, index) => (
            <li className="flex items-center py-2 gap-2" key={index}>
              <img
                src={TopAnime.poster}
                className="w-16 h-16  rounded-full overflow-hidden object-cover"
                alt="abcd"
              />

              <div className="py-2">
                <h3 className=" text-md">
                  {TopAnime.name.length > 23
                    ? TopAnime.name.slice(0, 22) + "..."
                    : TopAnime.name}
                </h3>
                {/* <div className="fd-infor">
                  <span className="fdi-item">abcd</span>
                </div> */}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MostPopularAnimes;
