import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import { products } from "../../data/products";
import { formatINR } from "../../utils/pricing";

function SearchBar({ onNavigate, className = "" }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.age.toLowerCase().includes(q) ||
          p.gender.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const goToSearch = (value) => {
    const trimmed = value.trim();
    setOpen(false);
    setActiveIndex(-1);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/shop");
    }
    onNavigate?.();
  };

  const selectProduct = (product) => {
    setOpen(false);
    setActiveIndex(-1);
    setQuery("");
    navigate(`/product/${product.id}`);
    onNavigate?.();
  };

  const handleKeyDown = (e) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setOpen(true);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        selectProduct(suggestions[activeIndex]);
      } else {
        goToSearch(query);
      }
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          goToSearch(query);
        }}
        role="search"
        className="flex items-center rounded-full border border-taupe bg-sand/70 px-4 py-2 transition focus-within:border-brand focus-within:bg-white"
      >
        <FiSearch className="shrink-0 text-brand-light" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search frocks, jackets, shoes..."
          aria-label="Search products"
          aria-autocomplete="list"
          aria-expanded={open && query.trim().length > 0}
          className="ml-2.5 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(-1);
            }}
            aria-label="Clear search"
            className="ml-1 text-muted hover:text-brand"
          >
            <FiX size={16} />
          </button>
        )}
      </form>

      {open && query.trim().length > 0 && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-[9600] overflow-hidden rounded-2xl border border-taupe bg-white shadow-xl"
        >
          {suggestions.length > 0 ? (
            <>
              <ul>
                {suggestions.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={idx === activeIndex}
                      onClick={() => selectProduct(item)}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition ${
                        idx === activeIndex ? "bg-sand" : "hover:bg-sand/60"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted">
                          {item.category} · {item.age}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-brand">
                        {formatINR(item.price)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => goToSearch(query)}
                className="block w-full border-t border-taupe bg-cream px-4 py-2.5 text-center text-xs font-semibold text-brand hover:bg-sand"
              >
                View all results for &ldquo;{query.trim()}&rdquo;
              </button>
            </>
          ) : (
            <p className="px-4 py-4 text-center text-sm text-muted">
              No matching products found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
