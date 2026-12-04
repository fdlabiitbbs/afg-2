import { NewsFeed } from "@/constants";

const News = () => {
  return (
    <div className="mx-4 my-8">
      <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-3">
        <h2 className="text-2xl font-bold text-gray-900">Latest News</h2>
      </div>

      <div className="divide-y divide-gray-200">
        {NewsFeed.map((news) => (
          <div key={news.id} className="group flex items-center justify-between gap-3 py-3 transition-colors duration-200 hover:bg-gray-50">
            <p className="flex-1 text-sm leading-relaxed text-gray-800 group-hover:text-gray-950">{news.title}</p>
            <span className="shrink-0 rounded border border-gray-300 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-gray-600">{news.category || "News"}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
