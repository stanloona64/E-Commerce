import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Heart, Menu, Search, ShoppingCart, UserRound, X } from "lucide-react";
import { useSelector } from "react-redux";
import md5 from "md5";
import { getCategoryGenderLabel, getCategoryPath, slugifyCategoryPart } from "../utils/category.js";
import { CartDropdown } from "../components/CartDropdown.jsx";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Team", href: "/team" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "#journal" },
  { label: "Contact", href: "/contact" },
  { label: "Sign Up", href: "/signup" },
  { label: "Pages", href: "#products" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const categories = useSelector((state) => state.products.categories);
  const categoryGroups = ["kadin", "erkek"].map((gender) => ({
    gender,
    label: getCategoryGenderLabel(gender),
    categories: categories.filter(
      (category) => slugifyCategoryPart(category.gender) === gender,
    ),
  }));
  const cart = useSelector((state) => state.shoppingCart.cart);
  const cartCount = cart.reduce((total, item) => total + item.count, 0);
  const user = useSelector((state) => state.client.user);
  const userEmail = user?.email;
  const avatarUrl = userEmail
    ? `https://www.gravatar.com/avatar/${md5(userEmail.trim().toLowerCase())}?d=identicon&s=64`
    : null;

  return (
    <header
      className="relative z-20 flex w-full border-b border-slate-100 bg-white"
      onMouseLeave={() => {
        setShopOpen(false);
        setCartOpen(false);
        setProfileOpen(false);
      }}
    >
      <nav className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
        <Link
          className="shrink-0 text-2xl font-bold tracking-tight text-slate-800"
          onClick={() => setMenuOpen(false)}
          to="/"
        >
          Bandage
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) =>
            item.label === "Shop" ? (
              <div
                className="flex items-center gap-1"
                key={item.label}
                onMouseEnter={() => setShopOpen(true)}
              >
                <Link
                  className="text-sm font-semibold text-slate-600 transition hover:text-sky-500"
                  to={item.href}
                >
                  {item.label}
                </Link>
                <button
                  aria-expanded={shopOpen}
                  aria-label="Toggle shop categories"
                  className="text-slate-600 hover:text-sky-500"
                  onClick={() => setShopOpen((open) => !open)}
                  type="button"
                >
                  <ChevronDown aria-hidden="true" size={15} />
                </button>
              </div>
            ) : item.href.startsWith("/") ? (
              <Link
                className="text-sm font-semibold text-slate-600 transition hover:text-sky-500"
                key={item.label}
                to={item.href}
              >
                {item.label}
              </Link>
            ) : (
              <a
                className="text-sm font-semibold text-slate-600 transition hover:text-sky-500"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </a>
            ),
          )}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <div className="relative">
            {userEmail ? (
              <>
                <button
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-2 text-sm font-semibold text-sky-500 transition hover:text-slate-800"
                  onClick={() => setProfileOpen((open) => !open)}
                  type="button"
                >
                  {avatarUrl ? (
                    <img alt="" className="h-7 w-7 rounded-full object-cover" src={avatarUrl} />
                  ) : (
                    <UserRound aria-hidden="true" size={16} />
                  )}
                  <span>{user?.name || userEmail}</span>
                  <ChevronDown aria-hidden="true" size={14} />
                </button>
                {profileOpen && (
                  <div
                    className="absolute right-0 top-full z-40 mt-3 w-56 rounded-lg border border-slate-100 bg-white p-2 text-slate-700 shadow-xl"
                    role="menu"
                  >
                    <Link
                      className="block rounded-md px-3 py-2 text-sm font-semibold hover:bg-slate-50 hover:text-sky-600"
                      onClick={() => setProfileOpen(false)}
                      role="menuitem"
                      to="/orders"
                    >
                      Previous Orders
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <Link
                className="flex items-center gap-2 text-sm font-semibold text-sky-500"
                to={{ pathname: "/login", state: { from: location.pathname } }}
              >
                <UserRound aria-hidden="true" size={16} />
                <span>Login / Register</span>
              </Link>
            )}
          </div>
          <button
            aria-label="Search products"
            className="text-sky-500 transition hover:text-slate-800"
            type="button"
          >
            <Search aria-hidden="true" size={19} />
          </button>
          <div className="relative">
            <button
              aria-expanded={cartOpen}
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative text-sky-500 transition hover:text-slate-800"
              onClick={() => setCartOpen((open) => !open)}
              type="button"
            >
              <ShoppingCart aria-hidden="true" size={19} />
              <span className="absolute -right-3 -top-2 text-[10px]">{cartCount}</span>
            </button>
            {cartOpen && (
              <CartDropdown
                cart={cart}
                categories={categories}
                onClose={() => setCartOpen(false)}
              />
            )}
          </div>
          <button
            aria-label="Favorites"
            className="text-sky-500 transition hover:text-slate-800"
            type="button"
          >
            <Heart aria-hidden="true" size={19} />
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <div className="relative">
            {userEmail ? (
              <>
                <button
                  aria-label={`Account menu for ${user?.name || userEmail}`}
                  aria-expanded={profileOpen}
                  className="flex items-center text-sky-500"
                  onClick={() => setProfileOpen((open) => !open)}
                  type="button"
                >
                  {avatarUrl ? (
                    <img alt="" className="h-7 w-7 rounded-full object-cover" src={avatarUrl} />
                  ) : (
                    <UserRound aria-hidden="true" size={19} />
                  )}
                </button>
                {profileOpen && (
                  <div
                    className="absolute right-0 top-full z-40 mt-3 w-52 rounded-lg border border-slate-100 bg-white p-2 text-slate-700 shadow-xl"
                    role="menu"
                  >
                    <p className="truncate px-3 py-2 text-xs text-slate-400">
                      {user?.name || userEmail}
                    </p>
                    <Link
                      className="block rounded-md px-3 py-2 text-sm font-semibold hover:bg-slate-50 hover:text-sky-600"
                      onClick={() => setProfileOpen(false)}
                      role="menuitem"
                      to="/orders"
                    >
                      Previous Orders
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <Link
                aria-label="Login or register"
                className="flex items-center text-sky-500"
                to={{ pathname: "/login", state: { from: location.pathname } }}
              >
                <UserRound aria-hidden="true" size={19} />
              </Link>
            )}
          </div>
          <div className="relative">
            <button
              aria-expanded={cartOpen}
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative text-sky-500"
              onClick={() => setCartOpen((open) => !open)}
              type="button"
            >
              <ShoppingCart aria-hidden="true" size={20} />
              <span className="absolute -right-3 -top-2 text-[10px]">{cartCount}</span>
            </button>
            {cartOpen && (
              <CartDropdown
                cart={cart}
                categories={categories}
                onClose={() => setCartOpen(false)}
              />
            )}
          </div>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="text-slate-700"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" size={23} /> : <Menu aria-hidden="true" size={23} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-t border-slate-100 bg-white px-6 py-6 shadow-lg md:hidden">
          {navigation.map((item) =>
            item.label === "Shop" ? (
              <div className="flex flex-col gap-4" key={item.label}>
                <div className="flex items-center justify-center gap-2">
                  <Link
                    className="text-center text-lg font-medium text-slate-600 hover:text-sky-500"
                    onClick={() => setMenuOpen(false)}
                    to={item.href}
                  >
                    {item.label}
                  </Link>
                  <button
                    aria-expanded={shopOpen}
                    aria-label="Toggle shop categories"
                    className="text-slate-600"
                    onClick={() => setShopOpen((open) => !open)}
                    type="button"
                  >
                    <ChevronDown aria-hidden="true" size={18} />
                  </button>
                </div>
                {shopOpen && (
                  <div className="grid grid-cols-2 gap-6 text-left">
                    {categoryGroups.map((group) => (
                      <div className="flex flex-col gap-3" key={group.gender}>
                        <h2 className="text-sm font-bold text-slate-800">{group.label}</h2>
                        {group.categories.map((category) => (
                          <Link
                            className="text-sm font-medium text-slate-600 hover:text-sky-500"
                            key={category.id}
                            onClick={() => setMenuOpen(false)}
                            to={getCategoryPath(category)}
                          >
                            {category.name}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : item.href.startsWith("/") ? (
              <Link
                className="text-center text-lg font-medium text-slate-600 hover:text-sky-500"
                key={item.label}
                onClick={() => setMenuOpen(false)}
                to={item.href}
              >
                {item.label}
              </Link>
            ) : (
              <a
                className="text-center text-lg font-medium text-slate-600 hover:text-sky-500"
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ),
          )}
        </div>
      )}

      {shopOpen && (
        <div className="absolute left-1/2 top-full z-30 hidden w-full max-w-[1200px] -translate-x-1/2 border-t border-slate-100 bg-white shadow-lg lg:block">
          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-12 px-8 py-6">
            {categoryGroups.map((group) => (
              <div className="flex flex-col items-start gap-4" key={group.gender}>
                <h2 className="text-sm font-bold text-slate-800">{group.label}</h2>
                {group.categories.map((category) => (
                  <Link
                    className="text-sm font-semibold text-slate-500 transition hover:text-sky-500"
                    key={category.id}
                    onClick={() => setShopOpen(false)}
                    to={getCategoryPath(category)}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
