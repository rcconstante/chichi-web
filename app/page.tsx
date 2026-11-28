import Image from "next/image";
import { MapPin, Utensils } from "lucide-react";
import MenuCarousel from "./menu-carousel";
import { StoreMap } from "./preferences";
import { foodpanda, grabFood, storeAddress } from "./shop-links";
import hero from "../public/images/hero-risers.webp";
import miniCakes from "../public/images/mini-cakes.webp";
import pieSlices from "../public/images/pie-slices.webp";
import creamCakes from "../public/images/cream-cakes.webp";
import storefront from "../public/images/storefront.webp";
import chocolateSwirl from "../public/images/chocolate-swirl.webp";
import ubeCakes from "../public/images/ube-cakes.webp";
import basqueCheesecake from "../public/images/basque-cheesecake.webp";
import smoresBar from "../public/images/smores-cookie.webp";
import brookie from "../public/images/brookie.webp";
import cookiesCreamBar from "../public/images/cookies-cream-bar.webp";

const mapQuery = encodeURIComponent("Chichi Frozen Yogurt, " + storeAddress);
const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
const mapEmbed = `https://maps.google.com/maps?q=${mapQuery}&z=17&output=embed`;
const favorites = [
  { name: "Classic Frozen Yogurt", note: "Our classic swirl, simple and tangy.", color: "vanilla", photo: "classic" },
  { name: "Strawberry Frozen Yogurt", note: "A creamy swirl with strawberry topping.", color: "strawberry", photo: "strawberry" },
  { name: "Blueberry Frozen Yogurt", note: "A swirl with a generous blueberry topping.", color: "blueberry", photo: "blueberry" },
  { name: "Biscoff Frozen Yogurt", note: "A creamy swirl with a cookie-crumble finish.", color: "biscoff", photo: "biscoff" },
  { name: "Matcha Frozen Yogurt", note: "Earthy matcha meets a creamy yogurt swirl.", color: "matcha", photo: "matcha" },
  { name: "Strawberry Yogurt Drink", note: "An iced yogurt drink with a fruity strawberry layer.", color: "strawberry", photo: "strawberry-drink" },
];

const desserts = [
  { name: "Mini Cakes", photo: miniCakes, alt: "Four purple mini cakes with ribbons of caramel-colored topping", color: "blueberry" },
  { name: "Pie Slices", photo: pieSlices, alt: "Individually boxed pie slices with a caramel-colored drizzle", color: "biscoff" },
  { name: "Cream-Topped Cakes", photo: creamCakes, alt: "Four cream-topped cakes with small white daisies", color: "vanilla" },
  { name: "Chocolate Cookie Swirl", photo: chocolateSwirl, alt: "A bowl of chocolate-drizzled frozen yogurt with cookie pieces", color: "biscoff" },
  { name: "Ube Cakes", photo: ubeCakes, alt: "Purple mini cakes with caramel-colored ribbons and ube crumbs", color: "blueberry" },
  { name: "Basque Cheesecake", photo: basqueCheesecake, alt: "A slice of Basque cheesecake lifted from the whole cake", color: "vanilla" },
  { name: "S’mores Cookie Bar", photo: smoresBar, alt: "A chocolate chip cookie bar with toasted marshmallows", color: "biscoff" },
  { name: "Brookie", photo: brookie, alt: "A tray of chocolate brownie and chocolate chip cookie dough", color: "biscoff" },
  { name: "Cookies & Cream Bar", photo: cookiesCreamBar, alt: "A baked cookie bar topped with chocolate sandwich cookies", color: "biscoff" },
];

function FoodpandaIcon() {
  return (
    <svg className="delivery-icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#d70f64" />
      <circle cx="14.5" cy="15.5" r="5" fill="#ffffff" />
      <circle cx="33.5" cy="15.5" r="5" fill="#ffffff" />
      <circle cx="14.5" cy="15.5" r="2.6" fill="#d70f64" />
      <circle cx="33.5" cy="15.5" r="2.6" fill="#d70f64" />
      <ellipse cx="24" cy="26.5" rx="14.5" ry="12.5" fill="#ffffff" />
      <ellipse cx="17.8" cy="25.5" rx="3.7" ry="4.4" transform="rotate(-16 17.8 25.5)" fill="#d70f64" />
      <ellipse cx="30.2" cy="25.5" rx="3.7" ry="4.4" transform="rotate(16 30.2 25.5)" fill="#d70f64" />
      <circle cx="18.3" cy="24.6" r="1.25" fill="#ffffff" />
      <circle cx="29.7" cy="24.6" r="1.25" fill="#ffffff" />
      <ellipse cx="24" cy="30.2" rx="2.3" ry="1.55" fill="#d70f64" />
      <path d="M21.4 33.1c.9 1.15 1.8 1.5 2.6 1.5s1.7-.35 2.6-1.5" fill="none" stroke="#d70f64" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function GrabFoodIcon() {
  return (
    <svg className="delivery-icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#00b14f" />
      <path
        d="M32.4 16.4A11.4 11.4 0 1 0 35.2 25H24.6"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32.4 16.4A11.4 11.4 0 1 0 35.2 25H24.6"
        fill="none"
        stroke="#00b14f"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DessertGallery({ items }: { items: typeof desserts }) {
  return (
    <div className="dessert-grid">
      {items.map(({ name, photo, alt, color }) => (
        <figure className="dessert-card" key={name}>
          <div className={`dessert-image ${color}`}>
            <Image src={photo} alt={alt} sizes="(max-width: 620px) calc(50vw - 1.45rem), (max-width: 1260px) 30vw, 380px" />
          </div>
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="frame hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">Chichi<span>Frozen Yogurt</span></h1>
            <p className="hero-description">Your neighborhood spot for creamy frozen yogurt, coffee, matcha, and refreshing yogurt drinks.</p>
            <div className="actions">
              <a className="button button-yellow" href="#menu"><Utensils aria-hidden="true" size={18} /> Explore Menu</a>
              <a className="button button-store" href="#location"><MapPin aria-hidden="true" size={19} /> Find Our Store</a>
            </div>
          </div>
          <Image className="hero-visual" src={hero}
            alt="Six Chichi yogurt cups on round limestone stands"
            sizes="(max-width: 750px) min(42rem, calc(100vw - 1rem)), (max-width: 1488px) 60vw, 866px" preload />
        </div>
      </section>

      <section className="section menu" id="menu" aria-labelledby="menu-title">
        <div className="frame section-intro menu-heading">
          <p className="eyebrow">The Chichi menu</p>
          <h2 id="menu-title">Find your favorite swirl.</h2>
          <p>Drag, swipe, or use the arrows to browse the frozen yogurt menu.</p>
        </div>
        <MenuCarousel>
          {favorites.map(({ name, note, color, photo }) => (
            <li className="flavor" key={name}>
              <div className={`flavor-image ${color}`}>
                <Image src={`/images/flavors/${photo}.webp`} alt="" fill draggable={false} sizes="(max-width: 500px) 74vw, (max-width: 900px) 36vw, 19.5rem" />
              </div>
              <div className="flavor-caption">
                <h3>{name}</h3>
                <p>{note}</p>
              </div>
            </li>
          ))}
        </MenuCarousel>
      </section>

      <section className="desserts" id="desserts" aria-labelledby="desserts-title">
        <div className="section frame">
          <div className="section-intro">
            <p className="eyebrow">The dessert counter</p>
            <h2 id="desserts-title">Save room for dessert.</h2>
          </div>
          <DessertGallery items={desserts.slice(0, 3)} />
          <details className="more-desserts">
            <summary>See more desserts</summary>
            <DessertGallery items={desserts.slice(3)} />
          </details>
        </div>
      </section>

      <section className="delivery" id="delivery" aria-labelledby="delivery-title">
        <div className="section frame about">
          <div className="section-copy">
            <p className="eyebrow">Chichi delivery</p>
            <h2 id="delivery-title">Get Chichi delivered.</h2>
            <p>Choose a delivery partner to see the current menu and check availability for your address.</p>
          </div>
          <div className="delivery-links">
            <a className="delivery-panda" href={foodpanda}>
              <FoodpandaIcon />
              <span className="delivery-label"><span>Order on</span><strong>foodpanda</strong></span>
            </a>
            <a className="delivery-grab" href={grabFood}>
              <GrabFoodIcon />
              <span className="delivery-label"><span>Order on</span><strong>GrabFood</strong></span>
            </a>
          </div>
        </div>
      </section>

      <section className="section frame about" id="about" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">About Chichi</p>
          <h2 id="about-title">A little swirl of happy.</h2>
        </div>
        <div className="section-copy">
          <p>Chichi is a frozen yogurt shop in Dasmariñas, Cavite. Start with a classic swirl, try one of our berry toppings, or pick up an iced matcha and a slice of cake.</p>
          <a href="#menu">Explore the menu</a>
        </div>
      </section>

      <section className="section frame visit" id="location" aria-labelledby="visit-title">
        <div className="visit-copy">
          <div>
            <p className="eyebrow">Visit Chichi</p>
            <h2 id="visit-title">See you in Dasmariñas!</h2>
          </div>
          <div className="visit-details">
            <address>{storeAddress}</address>
            <a className="button button-dark" href={directions}>Get directions</a>
          </div>
        </div>
        <div className="visit-media">
          <Image
            className="storefront"
            src={storefront}
            alt="The yellow Chichi Frozen Yogurt storefront in Dasmariñas"
            sizes="(max-width: 750px) calc(100vw - 2rem), (max-width: 1260px) 48vw, 610px"
          />
          <StoreMap src={mapEmbed} />
        </div>
      </section>
    </main>
  );
}
