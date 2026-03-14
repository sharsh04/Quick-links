"use client";
import { useState, useEffect } from "react";

export default function Shorten() {
  const [url, setUrl] = useState("");
  const [slug, setSlug] = useState("");
  const [generated, setGenerated] = useState("");
  const [links, setLinks] = useState([]);

  // Fetch all links from MongoDB
  const fetchLinks = async () => {
    try {
      const res = await fetch("/api/links");
      const data = await res.json();
      if (data.success) setLinks(data.links);
    } catch (error) {
      console.error("Failed to fetch links:", error);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const generate = async () => {
    if (!url || !slug) return alert("Please enter both a URL and a slug");
    
    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ url, slug }),
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    
    if (data.success) {
      setGenerated(`${window.location.origin}/${slug}`);
      setUrl("");
      setSlug("");
      fetchLinks(); // Refresh dashboard instantly
    } else {
      alert(data.message || "Error generating link");
    }
  };

  const deleteLink = async (slugToDelete) => {
    if (!confirm(`Are you sure you want to delete /${slugToDelete}?`)) return;

    const res = await fetch("/api/delete", {
      method: "DELETE",
      body: JSON.stringify({ slug: slugToDelete }),
      headers: { "Content-Type": "application/json" },
    });
    
    const data = await res.json();
    if (data.success) fetchLinks();
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Link copied to clipboard!");
  };

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-indigo-600 tracking-tight">CLIPLINKS</h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Simplify your links and track their performance.</p>
        </div>

        {/* --- GENERATOR CARD --- */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-slate-100 mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={url}
              placeholder="Paste long URL (e.g. google.com)" 
              className="flex-2 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
              onChange={(e) => setUrl(e.target.value)}
            />
            <input 
              type="text" 
              value={slug}
              placeholder="Custom slug" 
              className="flex-1 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition"
              onChange={(e) => setSlug(e.target.value)}
            />
            <button 
              onClick={generate}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4 rounded-2xl transition-all active:scale-95 shadow-lg shadow-indigo-100"
            >
              Shorten
            </button>
          </div>

          {generated && (
            <div className="mt-6 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex items-center justify-between">
                <span className="font-mono text-indigo-700 truncate font-bold">{generated}</span>
                <button 
                  onClick={() => copyToClipboard(generated)}
                  className="ml-4 bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition"
                >
                  Copy Link
                </button>
              </div>
            </div>
          )}
        </div>

        {/* --- ANALYTICS DASHBOARD --- */}
        <div className="bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="px-8 py-6 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800">Your Links</h2>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {links.length} {links.length === 1 ? 'Link' : 'Links'} Created
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-xs uppercase tracking-wider">
                  <th className="px-8 py-4 font-semibold">Short Link</th>
                  <th className="px-8 py-4 font-semibold hidden md:table-cell">Original Destination</th>
                  <th className="px-8 py-4 font-semibold text-center">Clicks</th>
                  <th className="px-8 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {links.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-8 py-10 text-center text-slate-400 italic">No links generated yet.</td>
                  </tr>
                ) : (
                  links.map((item) => (
                    <tr key={item.slug} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-8 py-5">
                        <span className="font-bold text-indigo-600">/{item.slug}</span>
                      </td>
                      <td className="px-8 py-5 text-slate-400 text-sm hidden md:table-cell truncate max-w-xs">
                        {item.url}
                      </td>
                      <td className="px-8 py-5 text-center">
                        <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-black px-3 py-1 rounded-full">
                          {item.clickCount || 0}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button 
                          onClick={() => deleteLink(item.slug)}
                          className="text-slate-300 hover:text-red-500 transition-colors p-2"
                          title="Delete link"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}