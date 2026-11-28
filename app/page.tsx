import Image from "next/image";
import MenuCarousel from "./menu-carousel";
import { StoreMap } from "./preferences";
import { facebook, instagram } from "./site-chrome";
import hero from "../public/images/hero-risers.webp";
import miniCakes from "../public/images/mini-cakes.png";
import pieSlices from "../public/images/pie-slices.png";
import creamCakes from "../public/images/cream-cakes.png";
import storefront from "../public/images/storefront.png";
import chocolateSwirl from "../public/images/chocolate-swirl.webp";
import ubeCakes from "../public/images/ube-cakes.webp";
import basqueCheesecake from "../public/images/basque-cheesecake.webp";
import smoresBar from "../public/images/smores-cookie.webp";
import brookie from "../public/images/brookie.webp";
import cookiesCreamBar from "../public/images/cookies-cream-bar.webp";

const address = "#76 I. Mangubat St. corner Malihan St. Zone IV, Dasmariñas, Philippines, 4114";
const mapQuery = encodeURIComponent("Chichi Frozen Yogurt, " + address);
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
];

const counterHighlights = [
  { name: "S’mores Cookie Bar", photo: smoresBar, alt: "A chocolate chip cookie bar with toasted marshmallows" },
  { name: "Brookie", photo: brookie, alt: "A tray of chocolate brownie and chocolate chip cookie dough" },
  { name: "Cookies & Cream Bar", photo: cookiesCreamBar, alt: "A baked cookie bar topped with chocolate sandwich cookies" },
];

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="frame hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">Chichi<span>Frozen Yogurt</span></h1>
            <p className="hero-description">Your neighborhood spot for creamy frozen yogurt, coffee, matcha, and refreshing yogurt drinks.</p>
            <div className="actions">
              <a className="button button-yellow" href="#menu">Explore Menu</a>
              <a className="button button-store" href="#location">Find Our Store</a>
            </div>
          </div>
          <Image className="hero-visual" src={hero}
            alt="Six Chichi yogurt cups on round limestone stands"
            sizes="(max-width: 750px) 100vw, (max-width: 1260px) 63vw, 800px" preload />
        </div>
      </section>

      <section className="section menu" id="menu" aria-labelledby="menu-title">
        <div className="frame section-intro menu-heading">
          <p className="eyebrow">The Chichi menu</p>
          <h2 id="menu-title">Find your favorite swirl.</h2>
          <p>From tangy classics to berry-topped swirls and iced yogurt drinks.</p>
        </div>
        <MenuCarousel>
          {favorites.map(({ name, note, color, photo }) => (
            <li className="flavor" key={name}>
              <div className={`flavor-image ${color}`}>
                <Image src={`/images/flavors/${photo}.webp`} alt="" fill sizes="(max-width: 500px) 74vw, (max-width: 900px) 36vw, 19.5rem" />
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
          <div className="dessert-grid">
            {desserts.map(({ name, photo, alt, color }) => (
              <figure className="dessert-card" key={name}>
                <div className={`dessert-image ${color}`}>
                  <Image src={photo} alt={alt} sizes="(max-width: 620px) 92vw, (max-width: 1260px) 31vw, 380px" />
                </div>
                <figcaption>{name}</figcaption>
              </figure>
            ))}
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
            <address>{address}</address>
            <a className="button button-dark" href={directions}>Get directions</a>
          </div>
        </div>
        <div className="visit-media">
          <Image
            className="storefront"
            src={storefront}
            alt="The yellow Chichi Frozen Yogurt storefront in Dasmariñas"
            sizes="(max-width: 700px) 92vw, (max-width: 1260px) 50vw, 650px"
          />
          <StoreMap src={mapEmbed} />
        </div>
      </section>
      <section className="events" id="events" aria-labelledby="events-title">
        <div className="section frame about">
          <div>
            <p className="eyebrow">Chichi for events</p>
            <h2 id="events-title">Bring Chichi to your celebration.</h2>
          </div>
          <div className="section-copy">
            <p>Planning a wedding, birthday, or get-together? Ask our events team what’s available for your date.</p>
            <a href={facebook}>Ask Chichi about events on Facebook</a>
          </div>
        </div>
      </section>

      <section className="section frame news" id="news" aria-labelledby="news-title">
        <div className="section-intro section-copy">
          <p className="eyebrow">Chichi news</p>
          <h2 id="news-title">From the Chichi counter.</h2>
          <p>A look at what we bake. <a href={instagram}>Follow Chichi on Instagram</a> for the latest flavors, promos, and shop updates.</p>
        </div>
        <div className="dessert-grid">
          {counterHighlights.map(({ name, photo, alt }) => (
            <figure className="dessert-card" key={name}>
              <div className="dessert-image biscoff">
                <Image src={photo} alt={alt} sizes="(max-width: 620px) 92vw, (max-width: 1260px) 31vw, 380px" />
              </div>
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
