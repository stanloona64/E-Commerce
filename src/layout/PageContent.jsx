import { Link, Route, Switch } from "react-router-dom";
import { ContactPage } from "../pages/ContactPage.jsx";
import { AboutUsPage } from "../pages/AboutUsPage.jsx";
import { ProtectedRoute } from "../components/ProtectedRoute.jsx";
import { CheckoutPage } from "../pages/CheckoutPage.jsx";
import { HomePage } from "../pages/HomePage.jsx";
import { LoginPage } from "../pages/LoginPage.jsx";
import { ProductDetailPage } from "../pages/ProductDetailPage.jsx";
import { PreviousOrdersPage } from "../pages/PreviousOrdersPage.jsx";
import { ShopPage } from "../pages/ShopPage.jsx";
import { SignupPage } from "../pages/SignupPage.jsx";
import { ShoppingCartPage } from "../pages/ShoppingCartPage.jsx";
import { TeamPage } from "../pages/TeamPage.jsx";
import { FavoritesPage } from "../pages/FavoritesPage.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-500">
        404
      </p>
      <h1 className="text-3xl font-bold text-slate-800">{t("Page not found")}</h1>
      <Link
        className="font-semibold text-sky-500 hover:text-slate-800"
        to="/"
      >
        {t("Return home")}
      </Link>
    </main>
  );
}

export function PageContent() {
  return (
    <div className="flex w-full flex-1 flex-col">
      <Switch>
        <Route component={HomePage} exact path="/" />
        <Route component={ShopPage} exact path="/shop" />
        <Route component={ShopPage} exact path="/shop/:gender" />
        <Route component={ShopPage} exact path="/shop/:gender/:categoryName/:categoryId" />
        <Route
          component={ProductDetailPage}
          exact
          path="/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId"
        />
        <Route component={ProductDetailPage} exact path="/product/:productId" />
        <Route component={ShoppingCartPage} exact path="/cart" />
        <ProtectedRoute exact path="/checkout">
          <CheckoutPage />
        </ProtectedRoute>
        <ProtectedRoute exact path="/orders">
          <PreviousOrdersPage />
        </ProtectedRoute>
        <ProtectedRoute exact path="/favorites">
          <FavoritesPage />
        </ProtectedRoute>
        <Route component={ContactPage} exact path="/contact" />
        <Route component={TeamPage} exact path="/team" />
        <Route component={AboutUsPage} exact path="/about" />
        <Route component={SignupPage} exact path="/signup" />
        <Route component={LoginPage} exact path="/login" />
        <Route component={NotFoundPage} />
      </Switch>
    </div>
  );
}
