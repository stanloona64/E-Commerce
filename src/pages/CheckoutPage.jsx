import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  LoaderCircle,
  MapPin,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import {
  createUserAddress,
  createUserCard,
  deleteUserAddress,
  deleteUserCard,
  createOrder,
  fetchUserCards,
  fetchUserAddresses,
  updateUserCard,
  updateUserAddress,
} from "../store/thunks.js";
import { setCart } from "../store/shoppingCart.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const cities = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Amasya", "Ankara",
  "Antalya", "Artvin", "Aydın", "Balıkesir", "Bilecik", "Bingöl",
  "Bitlis", "Bolu", "Burdur", "Bursa", "Çanakkale", "Çankırı",
  "Çorum", "Denizli", "Diyarbakır", "Edirne", "Elazığ", "Erzincan",
  "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari",
  "Hatay", "Isparta", "Mersin", "İstanbul", "İzmir", "Kars",
  "Kastamonu", "Kayseri", "Kırklareli", "Kırşehir", "Kocaeli", "Konya",
  "Kütahya", "Malatya", "Manisa", "Kahramanmaraş", "Mardin", "Muğla",
  "Muş", "Nevşehir", "Niğde", "Ordu", "Rize", "Sakarya",
  "Samsun", "Siirt", "Sinop", "Sivas", "Tekirdağ", "Tokat",
  "Trabzon", "Tunceli", "Şanlıurfa", "Uşak", "Van", "Yozgat",
  "Zonguldak", "Aksaray", "Bayburt", "Karaman", "Kırıkkale", "Batman",
  "Şırnak", "Bartın", "Ardahan", "Iğdır", "Yalova", "Karabük",
  "Kilis", "Osmaniye", "Düzce",
];

const emptyAddress = {
  title: "",
  name: "",
  surname: "",
  phone: "",
  city: "",
  district: "",
  neighborhood: "",
  address: "",
};

function formatPrice(price, language) {
  return new Intl.NumberFormat(language === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency: "TRY",
  }).format(price);
}

function AddressForm({ address, onCancel, onSubmit, saving }) {
  const { t } = useLanguage();
  const [values, setValues] = useState(address || emptyAddress);
  const inputClass =
    "h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-sky-400";
  const labelClass = "flex flex-col gap-2 text-sm font-semibold text-slate-700";

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit(values);
  }

  return (
    <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={submit}>
      <label className={labelClass}>
        {t("Address title")}
        <input
          autoComplete="address-line1"
          className={inputClass}
          maxLength={100}
          name="title"
          onChange={updateField}
          required
          value={values.title}
        />
      </label>
      <label className={labelClass}>
        {t("Phone")}
        <input
          autoComplete="tel"
          className={inputClass}
          maxLength={32}
          name="phone"
          onChange={updateField}
          required
          type="tel"
          value={values.phone}
        />
      </label>
      <label className={labelClass}>
        {t("Name")}
        <input
          autoComplete="given-name"
          className={inputClass}
          maxLength={100}
          name="name"
          onChange={updateField}
          required
          value={values.name}
        />
      </label>
      <label className={labelClass}>
        {t("Surname")}
        <input
          autoComplete="family-name"
          className={inputClass}
          maxLength={100}
          name="surname"
          onChange={updateField}
          required
          value={values.surname}
        />
      </label>
      <label className={labelClass}>
        {t("City (İl)")}
        <select
          autoComplete="address-level1"
          className={inputClass}
          name="city"
          onChange={updateField}
          required
          value={values.city}
        >
          <option value="">{t("Select a city")}</option>
          {cities.map((city) => (
            <option key={city} value={city.toLocaleLowerCase("tr-TR")}>
              {city}
            </option>
          ))}
        </select>
      </label>
      <label className={labelClass}>
        {t("District (İlçe)")}
        <input
          autoComplete="address-level2"
          className={inputClass}
          maxLength={100}
          name="district"
          onChange={updateField}
          required
          value={values.district}
        />
      </label>
      <label className={labelClass}>
        {t("Neighborhood (Mahalle)")}
        <input
          className={inputClass}
          maxLength={120}
          name="neighborhood"
          onChange={updateField}
          required
          value={values.neighborhood}
        />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        {t("Address details (street, building and door number)")}
        <textarea
          autoComplete="street-address"
          className="min-h-24 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-sky-400"
          maxLength={1000}
          name="address"
          onChange={updateField}
          required
          rows={3}
          value={values.address}
        />
      </label>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button
          className="flex min-h-11 items-center gap-2 rounded-md bg-sky-500 px-5 text-sm font-bold text-white transition hover:bg-sky-400 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          {saving && <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />}
          {t("Save address")}
        </button>
        <button
          className="min-h-11 rounded-md border border-slate-200 px-5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          onClick={onCancel}
          type="button"
        >
          {t("Cancel")}
        </button>
      </div>
    </form>
  );
}

function CardForm({ card, onCancel, onSubmit, saving }) {
  const { t } = useLanguage();
  const [values, setValues] = useState({
    card_no: "",
    expire_month: card?.expire_month || "",
    expire_year: card?.expire_year || "",
    name_on_card: card?.name_on_card || "",
  });
  const inputClass =
    "h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-sky-400";
  const labelClass = "flex flex-col gap-2 text-sm font-semibold text-slate-700";

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: name === "card_no" ? value.replace(/\D/g, "").slice(0, 19) : value,
    }));
  }

  function submit(event) {
    event.preventDefault();
    onSubmit({
      ...values,
      expire_month: Number(values.expire_month),
      expire_year: Number(values.expire_year),
    });
  }

  return (
    <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={submit}>
      <label className={`${labelClass} sm:col-span-2`}>
        {t("Card number")}
        <input
          autoComplete="cc-number"
          className={inputClass}
          inputMode="numeric"
          maxLength={19}
          name="card_no"
          onChange={updateField}
          pattern="[0-9]{12,19}"
          placeholder={card ? t("Enter the full card number to update") : "1234123412341234"}
          required
          value={values.card_no}
        />
      </label>
      <label className={labelClass}>
        {t("Expiry month")}
        <select
          autoComplete="cc-exp-month"
          className={inputClass}
          name="expire_month"
          onChange={updateField}
          required
          value={values.expire_month}
        >
          <option value="">{t("Month")}</option>
          {Array.from({ length: 12 }, (_, index) => index + 1).map((month) => (
            <option key={month} value={month}>{String(month).padStart(2, "0")}</option>
          ))}
        </select>
      </label>
      <label className={labelClass}>
        {t("Expiry year")}
        <select
          autoComplete="cc-exp-year"
          className={inputClass}
          name="expire_year"
          onChange={updateField}
          required
          value={values.expire_year}
        >
          <option value="">{t("Year")}</option>
          {Array.from({ length: 15 }, (_, index) => new Date().getFullYear() + index).map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        {t("Name on card")}
        <input
          autoComplete="cc-name"
          className={inputClass}
          maxLength={100}
          name="name_on_card"
          onChange={updateField}
          required
          value={values.name_on_card}
        />
      </label>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button
          className="flex min-h-11 items-center gap-2 rounded-md bg-sky-500 px-5 text-sm font-bold text-white transition hover:bg-sky-400 disabled:opacity-60"
          disabled={saving}
          type="submit"
        >
          {saving && <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />}
          {t("Save card")}
        </button>
        <button
          className="min-h-11 rounded-md border border-slate-200 px-5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          onClick={onCancel}
          type="button"
        >
          {t("Cancel")}
        </button>
      </div>
    </form>
  );
}

function AddressCard({
  address,
  selected,
  onSelect,
  onEdit,
  onDelete,
  deleting,
}) {
  const { t } = useLanguage();
  return (
    <article
      className={`rounded-lg border p-4 transition ${
        selected ? "border-sky-400 bg-sky-50/50" : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          aria-label={`${t("Use")} ${address.title} ${t("address")}`}
          checked={selected}
          className="mt-1 h-4 w-4 accent-sky-500"
          onChange={onSelect}
          type="radio"
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-slate-800">{address.title}</h3>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {address.name} {address.surname}
          </p>
          <p className="mt-1 text-sm text-slate-500">{address.phone}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {address.address}, {address.neighborhood}, {address.district},{" "}
            {address.city}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            aria-label={`${t("Edit")} ${address.title}`}
            className="rounded p-1 text-slate-500 hover:bg-white hover:text-sky-600"
            onClick={onEdit}
            type="button"
          >
            <Pencil aria-hidden="true" size={16} />
          </button>
          <button
            aria-label={`${t("Delete")} ${address.title}`}
            className="rounded p-1 text-slate-500 hover:bg-white hover:text-rose-600"
            disabled={deleting}
            onClick={onDelete}
            type="button"
          >
            {deleting ? (
              <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />
            ) : (
              <Trash2 aria-hidden="true" size={16} />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

function AddressSection({
  addressFormFor,
  addresses,
  billingSameAsShipping,
  deletingId,
  formError,
  onAddAddress,
  onBillingSameChange,
  onCancelAddressForm,
  onDeleteAddress,
  onEditAddress,
  onSaveAddress,
  onSelectAddress,
  saving,
  section,
  selectedId,
  title,
}) {
  const { t } = useLanguage();
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-slate-800">{t(title)}</h2>
        {section === "shipping" && (
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              checked={billingSameAsShipping}
              className="h-4 w-4 accent-sky-500"
              onChange={(event) => onBillingSameChange(event.target.checked)}
              type="checkbox"
            />
            {t("Use the same address for billing")}
          </label>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <button
          className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 text-sm font-semibold text-slate-600 transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-600"
          onClick={() => onAddAddress(section)}
          type="button"
        >
          <Plus aria-hidden="true" size={24} />
          {t("Add Address")}
        </button>
        {addresses.map((address) => (
          <AddressCard
            address={address}
            deleting={deletingId === address.id}
            key={address.id}
            onDelete={() => onDeleteAddress(address.id)}
            onEdit={() => onEditAddress(address)}
            onSelect={() => onSelectAddress(address, section)}
            selected={String(address.id) === selectedId}
          />
        ))}
      </div>
      {addressFormFor === section && (
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <h3 className="font-bold text-slate-800">{t("Add a new address")}</h3>
          <AddressForm
            address={emptyAddress}
            onCancel={onCancelAddressForm}
            onSubmit={onSaveAddress}
            saving={saving}
          />
          {formError && (
            <p className="mt-3 text-sm text-rose-600" role="alert">{formError}</p>
          )}
        </div>
      )}
    </section>
  );
}

function CreditCardSection({
  cardError,
  cardFormOpen,
  cards,
  deletingCardId,
  editingCard,
  onAddCard,
  onCancelCardForm,
  onDeleteCard,
  onEditCard,
  onSaveCard,
  onSelectCard,
  savingCard,
  selectedCardId,
}) {
  const { t } = useLanguage();
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-800">{t("Payment Method")}</h2>
          <p className="mt-1 text-sm text-slate-500">
            {t("Select a saved card or add a new one.")}
          </p>
        </div>
        <button
          className="flex min-h-10 items-center gap-2 rounded-md border border-sky-200 px-4 text-sm font-bold text-sky-600 transition hover:bg-sky-50"
          onClick={onAddCard}
          type="button"
        >
          <Plus aria-hidden="true" size={17} />
          {t("Add new card")}
        </button>
      </div>

      {cardError && (
        <div className="mb-4 rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700" role="alert">
          {cardError}
        </div>
      )}

      {cards.length === 0 && !cardFormOpen ? (
        <div className="rounded-lg border border-dashed border-slate-200 py-10 text-center">
          <CreditCard aria-hidden="true" className="mx-auto mb-3 text-slate-300" size={34} />
          <p className="text-sm font-semibold text-slate-700">{t("No saved cards yet")}</p>
          <p className="mt-1 text-sm text-slate-500">{t("Add a card to save it to your account.")}</p>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {cards.map((card) => (
            <article
              className={`rounded-lg border p-4 transition ${
                String(card.id) === selectedCardId
                  ? "border-sky-400 bg-sky-50/50"
                  : "border-slate-200 bg-white"
              }`}
              key={card.id}
            >
              <div className="flex items-start gap-3">
                <input
                  aria-label={`Select card ending in ${card.card_no.slice(-4)}`}
                  checked={String(card.id) === selectedCardId}
                  className="mt-1 h-4 w-4 accent-sky-500"
                  name="payment-card"
                  onChange={() => onSelectCard(String(card.id))}
                  type="radio"
                />
                <CreditCard aria-hidden="true" className="mt-0.5 shrink-0 text-sky-500" size={21} />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-800">{card.name_on_card}</p>
                  <p className="mt-1 font-mono text-sm tracking-wider text-slate-600">
                    {card.card_no}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {t("Expires")} {String(card.expire_month).padStart(2, "0")}/{card.expire_year}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    aria-label={`Edit card ending in ${card.card_no.slice(-4)}`}
                    className="rounded p-1 text-slate-500 hover:bg-white hover:text-sky-600"
                    onClick={() => onEditCard(card)}
                    type="button"
                  >
                    <Pencil aria-hidden="true" size={16} />
                  </button>
                  <button
                    aria-label={`Delete card ending in ${card.card_no.slice(-4)}`}
                    className="rounded p-1 text-slate-500 hover:bg-white hover:text-rose-600"
                    disabled={deletingCardId === card.id}
                    onClick={() => onDeleteCard(card.id)}
                    type="button"
                  >
                    {deletingCardId === card.id ? (
                      <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />
                    ) : (
                      <Trash2 aria-hidden="true" size={16} />
                    )}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {cardFormOpen && (
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <h3 className="font-bold text-slate-800">
            {editingCard ? t("Update card") : t("Add a new card")}
          </h3>
          {editingCard && (
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {t("For security, saved card numbers are masked. Enter the full card number to update it.")}
            </p>
          )}
          <CardForm
            card={editingCard}
            key={editingCard?.id || "new"}
            onCancel={onCancelCardForm}
            onSubmit={onSaveCard}
            saving={savingCard}
          />
        </div>
      )}
      <p className="mt-4 text-xs leading-5 text-slate-400">
        {t("Card details are encrypted in the database and only the last four digits are shown. Payment processing is not connected.")}
      </p>
    </section>
  );
}

export function CheckoutPage() {
  const dispatch = useDispatch();
  const history = useHistory();
  const { language, t } = useLanguage();
  const addresses = useSelector((state) => state.client.addressList);
  const cards = useSelector((state) => state.client.creditCards);
  const cart = useSelector((state) => state.shoppingCart.cart);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [addressFormFor, setAddressFormFor] = useState("");
  const [editingAddress, setEditingAddress] = useState(null);
  const [shippingAddressId, setShippingAddressId] = useState("");
  const [billingAddressId, setBillingAddressId] = useState("");
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [step, setStep] = useState(1);
  const [cardsLoading, setCardsLoading] = useState(false);
  const [cardSaving, setCardSaving] = useState(false);
  const [deletingCardId, setDeletingCardId] = useState(null);
  const [cardError, setCardError] = useState("");
  const [cardFormOpen, setCardFormOpen] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [selectedCardId, setSelectedCardId] = useState("");
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [completedOrder, setCompletedOrder] = useState(null);

  useEffect(() => {
    let active = true;
    dispatch(fetchUserAddresses())
      .then((savedAddresses) => {
        if (!active) return;
        if (savedAddresses.length > 0) {
          setShippingAddressId(String(savedAddresses[0].id));
          setBillingAddressId(String(savedAddresses[0].id));
        }
      })
      .catch((error) => {
        if (!active) return;
        if (error.response?.status === 401 || error.response?.status === 403) {
          history.replace("/login", { from: "/checkout" });
          return;
        }
        setLoadError(
          error.response?.data?.message || t("Could not load your saved addresses."),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch, history]);

  useEffect(() => {
    if (step !== 2) return undefined;
    let active = true;
    setCardsLoading(true);
    setCardError("");
    dispatch(fetchUserCards())
      .then((savedCards) => {
        if (active && savedCards.length > 0) {
          setSelectedCardId((current) => current || String(savedCards[0].id));
        }
      })
      .catch((error) => {
        if (!active) return;
        if (error.response?.status === 401 || error.response?.status === 403) {
          history.replace("/login", { from: "/checkout" });
          return;
        }
        setCardError(error.response?.data?.message || t("Could not load your saved cards."));
      })
      .finally(() => {
        if (active) setCardsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch, history, step]);

  const selectedShippingAddressId =
    shippingAddressId || String(addresses[0]?.id || "");
  const selectedBillingAddressId =
    billingAddressId || String(addresses[0]?.id || "");
  const productsTotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) =>
          item.checked ? sum + Number(item.product.price || 0) * item.count : sum,
        0,
      ),
    [cart],
  );

  function openNewAddress(section) {
    setEditingAddress(null);
    setAddressFormFor(section);
    setFormError("");
  }

  function openEditAddress(address) {
    setEditingAddress(address);
    setAddressFormFor("edit");
    setFormError("");
  }

  async function saveAddress(values) {
    setSaving(true);
    setFormError("");
    const payload = {
      ...values,
      ...(editingAddress ? { id: editingAddress.id } : {}),
    };

    try {
      const savedAddress = editingAddress
        ? await dispatch(updateUserAddress(payload))
        : await dispatch(createUserAddress(payload));
      const savedId = String(savedAddress.id);
      if (addressFormFor === "billing" && !billingSameAsShipping) {
        setBillingAddressId(savedId);
      } else {
        setShippingAddressId(savedId);
        if (billingSameAsShipping) setBillingAddressId(savedId);
      }
      setAddressFormFor("");
      setEditingAddress(null);
      toast.success(editingAddress ? t("Address updated.") : t("Address saved."));
    } catch (error) {
      setFormError(
        error.response?.data?.message || t("Could not save your address."),
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteAddress(addressId) {
    setDeletingId(addressId);
    try {
      await dispatch(deleteUserAddress(addressId));
      if (String(addressId) === shippingAddressId) setShippingAddressId("");
      if (String(addressId) === billingAddressId) setBillingAddressId("");
      toast.success(t("Address deleted."));
    } catch (error) {
      toast.error(error.response?.data?.message || t("Could not delete the address."));
    } finally {
      setDeletingId(null);
    }
  }

  function openNewCard() {
    setEditingCard(null);
    setCardFormOpen(true);
    setCardError("");
  }

  function openEditCard(card) {
    setEditingCard(card);
    setCardFormOpen(true);
    setCardError("");
  }

  async function saveCard(values) {
    setCardSaving(true);
    setCardError("");
    try {
      const savedCard = editingCard
        ? await dispatch(updateUserCard({ ...values, id: editingCard.id }))
        : await dispatch(createUserCard(values));
      setSelectedCardId(String(savedCard.id));
      setCardFormOpen(false);
      setEditingCard(null);
      toast.success(editingCard ? t("Card updated.") : t("Card saved."));
    } catch (error) {
      setCardError(
        error.response?.data?.message || t("Could not save your card."),
      );
    } finally {
      setCardSaving(false);
    }
  }

  async function deleteCard(cardId) {
    setDeletingCardId(cardId);
    try {
      await dispatch(deleteUserCard(cardId));
      if (String(cardId) === selectedCardId) {
        const remainingCard = cards.find((card) => card.id !== cardId);
        setSelectedCardId(remainingCard ? String(remainingCard.id) : "");
      }
      if (editingCard?.id === cardId) {
        setEditingCard(null);
        setCardFormOpen(false);
      }
      toast.success(t("Card deleted."));
    } catch (error) {
      toast.error(error.response?.data?.message || t("Could not delete the card."));
    } finally {
      setDeletingCardId(null);
    }
  }

  async function submitOrder() {
    if (!selectedShippingAddressId) {
      setOrderError(t("Select or add a shipping address before ordering."));
      return;
    }
    if (!selectedCardId) {
      setOrderError(t("Select or add a saved payment method before ordering."));
      return;
    }
    const selectedProducts = cart.filter((item) => item.checked);
    if (selectedProducts.length === 0 || productsTotal <= 0) {
      setOrderError(t("Select at least one product in your cart."));
      return;
    }
    if (selectedProducts.some(({ product }) => product.source === "fakestore")) {
      setOrderError(t("Fake Store sample products cannot be submitted to this store's order service."));
      return;
    }

    setOrderSubmitting(true);
    setOrderError("");
    try {
      const order = await dispatch(
        createOrder({
          address_id: Number(selectedShippingAddressId),
          order_date: new Date().toISOString().slice(0, 19),
          payment_card_id: Number(selectedCardId),
          price: Number(productsTotal.toFixed(2)),
          products: selectedProducts.map(({ count, product }) => ({
            product_id: Number(product.id),
            count,
            detail: product.detail || "",
          })),
        }),
      );
      if (!order?.id) {
        throw new Error("Order API response did not contain an order id.");
      }
      dispatch(setCart([]));
      setCompletedOrder(order);
    } catch (error) {
      setOrderError(
        error.response?.data?.message || error.message || t("Could not create your order."),
      );
    } finally {
      setOrderSubmitting(false);
    }
  }

  function continueToPayment() {
    if (!selectedShippingAddressId) {
      toast.error(t("Add or select a shipping address to continue."));
      return;
    }
    if (!billingSameAsShipping && !selectedBillingAddressId) {
      toast.error(t("Add or select a billing address to continue."));
      return;
    }
    setStep(2);
  }

  const addressSectionProps = {
    addressFormFor,
    addresses,
    billingSameAsShipping,
    deletingId,
    formError,
    onAddAddress: openNewAddress,
    onBillingSameChange: setBillingSameAsShipping,
    onCancelAddressForm: () => setAddressFormFor(""),
    onDeleteAddress: deleteAddress,
    onEditAddress: openEditAddress,
    onSaveAddress: saveAddress,
    onSelectAddress: (address, section) => {
      if (section === "billing" && !billingSameAsShipping) {
        setBillingAddressId(String(address.id));
      } else {
        setShippingAddressId(String(address.id));
        if (billingSameAsShipping) setBillingAddressId(String(address.id));
      }
    },
    saving,
  };

  const editingAddressForm = addressFormFor === "edit" && editingAddress;

  if (completedOrder) {
    return (
      <main className="flex w-full flex-1 items-center justify-center px-5 py-12">
        <section className="w-full max-w-xl rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm sm:p-12">
          <CheckCircle2
            aria-hidden="true"
            className="mx-auto mb-5 text-emerald-500"
            size={58}
          />
          <h1 className="text-3xl font-bold text-slate-800">
            {t("Thank you for your order!")}
          </h1>
          <p className="mt-3 text-slate-600">
            {t("Your order has been created successfully.")}
          </p>
          <p className="mt-2 text-sm text-amber-700">
            {t("Payment is pending; no payment was charged.")}
          </p>
          <div className="my-7 rounded-lg bg-slate-50 p-4 text-left text-sm">
            <p className="flex justify-between gap-4">
              <span className="text-slate-500">{t("Order number")}</span>
              <strong className="text-slate-800">#{completedOrder.id}</strong>
            </p>
            <p className="mt-3 flex justify-between gap-4">
              <span className="text-slate-500">{t("Order total")}</span>
              <strong className="text-slate-800">{formatPrice(completedOrder.price, language)}</strong>
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400"
            to="/"
          >
            {t("Continue shopping")}
          </Link>
        </section>
      </main>
    );
  }

  if (loading) {
    return (
      <main
        aria-label={t("Loading saved addresses")}
        className="flex min-h-[60vh] flex-1 items-center justify-center text-sky-500"
        role="status"
      >
        <LoaderCircle aria-hidden="true" className="animate-spin" size={40} />
        <span className="sr-only">{t("Loading saved addresses")}</span>
      </main>
    );
  }

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-5 py-8 sm:px-8 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">{t("Create Order")}</h1>
          <div aria-label="Checkout steps" className="grid max-w-2xl grid-cols-2 gap-3">
            <div className={`rounded-lg border-b-4 p-4 ${step === 1 ? "border-sky-500 bg-white" : "border-emerald-500 bg-white"}`}>
              <p className="text-xs font-bold uppercase text-sky-600">{t("Step 1")}</p>
              <p className="mt-1 font-bold text-slate-800">{t("Address Information")}</p>
            </div>
            <div className={`rounded-lg border-b-4 p-4 ${step === 2 ? "border-sky-500 bg-white" : "border-slate-200 bg-white"}`}>
              <p className="text-xs font-bold uppercase text-slate-500">{t("Step 2")}</p>
              <p className="mt-1 font-bold text-slate-800">{t("Payment Options")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full flex-1">
        <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-10">
          <div className="flex min-w-0 flex-col gap-5">
            {loadError && (
              <div
                className="flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
                role="alert"
              >
                <AlertCircle aria-hidden="true" className="shrink-0" size={18} />
                <p>{loadError}</p>
              </div>
            )}
            {step === 1 ? (
              <>
                <div className="flex items-start gap-3 rounded-lg bg-sky-50 p-4 text-sm leading-6 text-slate-600">
                  <MapPin aria-hidden="true" className="mt-1 shrink-0 text-sky-500" size={18} />
                  <p>
                    {t("Addresses are saved securely to your account and can be reused for shipping or billing.")}
                  </p>
                </div>

                <AddressSection
                  {...addressSectionProps}
                  section="shipping"
                  selectedId={selectedShippingAddressId}
                  title={t("Shipping Address")}
                />

                {!billingSameAsShipping && (
                  <AddressSection
                    {...addressSectionProps}
                    section="billing"
                    selectedId={selectedBillingAddressId}
                    title={t("Billing Address")}
                  />
                )}

                {editingAddressForm && (
                  <section className="rounded-xl border border-sky-200 bg-sky-50/50 p-5 sm:p-6">
                    <h2 className="font-bold text-slate-800">{t("Edit address")}</h2>
                    <AddressForm
                      address={editingAddress}
                      key={editingAddress.id}
                      onCancel={() => {
                        setAddressFormFor("");
                        setEditingAddress(null);
                      }}
                      onSubmit={saveAddress}
                      saving={saving}
                    />
                    {formError && (
                      <p className="mt-3 text-sm text-rose-600" role="alert">
                        {formError}
                      </p>
                    )}
                  </section>
                )}

              </>
            ) : (
              <>
                <CreditCardSection
                  cardError={cardError}
                  cardFormOpen={cardFormOpen}
                  cards={cards}
                  deletingCardId={deletingCardId}
                  editingCard={editingCard}
                  onAddCard={openNewCard}
                  onCancelCardForm={() => {
                    setCardFormOpen(false);
                    setEditingCard(null);
                  }}
                  onDeleteCard={deleteCard}
                  onEditCard={openEditCard}
                  onSaveCard={saveCard}
                  onSelectCard={setSelectedCardId}
                  savingCard={cardSaving}
                  selectedCardId={selectedCardId}
                />
                {orderError && (
                  <p className="rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700" role="alert">
                    {orderError}
                  </p>
                )}
                {cardsLoading && (
                  <p className="flex items-center gap-2 text-sm text-sky-600" role="status">
                    <LoaderCircle aria-hidden="true" className="animate-spin" size={16} />
                    {t("Loading saved cards...")}
                  </p>
                )}
                <button
                  className="flex items-center gap-1 text-sm font-bold text-sky-600 hover:text-sky-500"
                  onClick={() => setStep(1)}
                  type="button"
                >
                  <ChevronLeft aria-hidden="true" size={17} />
                  {t("Back to addresses")}
                </button>
              </>
            )}
          </div>

          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
            <h2 className="mb-5 text-xl font-bold text-slate-800">{t("Order Summary")}</h2>
            <dl className="flex flex-col gap-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">{t("Products total")}</dt>
                <dd className="whitespace-nowrap font-semibold text-slate-800">
                  {formatPrice(productsTotal, language)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">{t("Shipping")}</dt>
                <dd className="font-semibold text-slate-800">{formatPrice(0, language)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">{t("Discount")}</dt>
                <dd className="font-semibold text-emerald-600">-{formatPrice(0, language)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
                <dt className="font-bold text-slate-800">{t("Grand total")}</dt>
                <dd className="whitespace-nowrap text-lg font-bold text-sky-600">
                  {formatPrice(productsTotal, language)}
                </dd>
              </div>
            </dl>
            {step === 1 ? (
              <button
                className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-sky-500 px-5 text-sm font-bold text-white transition hover:bg-sky-400"
                onClick={continueToPayment}
                type="button"
              >
                {t("Save and continue")}
                <ChevronRight aria-hidden="true" size={17} />
              </button>
            ) : (
              <button
                className={`mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-5 text-sm font-bold text-white ${
                  orderSubmitting || !selectedCardId || productsTotal <= 0
                    ? "cursor-not-allowed bg-slate-300"
                    : "bg-sky-500 transition hover:bg-sky-400"
                }`}
                disabled={orderSubmitting || !selectedCardId || productsTotal <= 0}
                onClick={submitOrder}
                type="button"
              >
                {orderSubmitting && (
                  <LoaderCircle aria-hidden="true" className="animate-spin" size={17} />
                )}
                {orderSubmitting ? t("Creating order...") : t("Create Order")}
              </button>
            )}
            <Link
              className="mt-4 block text-center text-sm font-semibold text-slate-500 hover:text-sky-500"
              to="/cart"
            >
              {t("Return to cart")}
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
