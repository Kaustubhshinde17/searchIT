import { motion } from 'framer-motion';
import { Newspaper, TrendingUp } from 'lucide-react';

const NewsWidget = ({ query, realData }) => {
    // Use Real Data if available, fallback to mock (or empty)
    const news = realData?.news || [];

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md shadow-xl"
        >
            <div className="flex items-center gap-2 mb-4">
                <Newspaper className="w-5 h-5 text-green-400" />
                <h3 className="text-lg font-bold text-white">Latest Updates</h3>
            </div>

            <div className="space-y-4">
                {(news.length > 0 ? news : [
                    { title: `${query} Breaking News`, source: "Google News", url: `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=nws` },
                    { title: `Latest Updates on ${query}`, source: "Global Feed", url: `https://www.google.com/search?q=${encodeURIComponent(query + " updates")}` },
                    { title: `${query} - What you need to know`, source: "Top Story", url: `https://www.google.com/search?q=${encodeURIComponent(query + " top stories")}` }
                ]).map((article, index) => (
                    <a key={index} href={article.link || article.url} target="_blank" rel="noopener noreferrer" className="block relative pl-4 border-l-2 border-green-500/30 hover:border-green-500 transition-colors cursor-pointer group">
                        <p className="text-xs text-gray-400 mb-1">{article.source || "News Source"}</p>
                        <h4 className="text-sm font-medium text-gray-200 group-hover:text-green-300 transition-colors line-clamp-2">
                            {article.title}
                        </h4>
                    </a>
                ))}
            </div>
        </motion.div>
    );
};

export default NewsWidget;
