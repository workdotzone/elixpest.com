import { site, stats } from "@/lib/site";
import FaqAccordion from "@/components/FaqAccordion";
import HeroSlider from "@/components/HeroSlider";
import JsonLd from "@/components/JsonLd";
import { faqSchema, pageMetadata, pageUrl } from "@/lib/seo";
import Link from "next/link";
import Img from "@/components/Img";
import CtaStripDark from "@/components/CtaStripDark";
import Divider from "@/components/Divider";
import { SidebarForm, WideForm } from "@/components/Forms";

const pests = [
  {
    id: "mosquito",
    title: "Mosquito Control",
    img: "mosquito-pest-control.jpg",
    desc: "Mosquitos are very harmful as they infect germs of fatal diseases like malaria, dengue, etc. Our professionals at Elix Pest will protect you from these deadly diseases with the help of professional pest treatment in Mumbai.",
  },
  {
    id: "termite",
    title: "Termite Control",
    img: "post-pre-termite-control.jpg",
    desc: "Termites are widely known for their destructive power. They damage wooden furniture, books, documents, doors, windows, etc. Contact us now for the best pest control in Mumbai to get rid of termites.",
  },
  {
    id: "wood-borer",
    title: "Wood Borer Control",
    img: "wood-borer-control.jpg",
    desc: "As the name suggests, wooden borer damages wooden furniture and makes them fragile. We provide our customers with the best pest control services in Mumbai with 100% safety.",
  },
  {
    id: "cockroach",
    title: "Cockroach Control",
    img: "pest-control-for-cockroach.jpg",
    desc: "The cockroach is one of the most annoying pests in houses. It damages the surface and infects the food. Our experts use scientifically proven techniques to exterminate the problem.",
  },
  {
    id: "spider",
    title: "Spider Control",
    img: "spider-pest-control.jpg",
    desc: "Spiders leave webs across rooms and storage areas. A bite can be painful and may need medical attention. If you feel annoyed due to the abundance of spiders at your home or office, contact us. Elix Pest will help you to get rid of them at the most reasonable price.",
  },
  {
    id: "fly",
    title: "Fly Control",
    img: "house-fly-pest-control.jpg",
    desc: "Flies seem non-harmful but are the dirtiest of insects. A fly carries the germs of cholera, typhoid, salmonella, dysentery, etc. Children and older people are most at risk.",
  },
  {
    id: "lizard",
    title: "Lizard Control",
    img: "lizard-pest-control.jpg",
    desc: "Lizard is not a dangerous reptile like that of cockroaches or other ones. Lizards carry the salmonella bacteria that is very harmful to the kids. If you find too many lizards at your home premises, you must contact Elix Pest experts.",
  },
  {
    id: "rodent",
    title: "Rodent Control",
    img: "rodent-control-services.jpg",
    desc: "The rodent is one of the most dangerous pests for residential properties. It carries germs of tuberculosis, plague, tapeworms, salmonella, and many more and infects the food items with germs. It also damages properties.",
  },
  {
    id: "bed-bugs",
    title: "Bed Bugs Control",
    img: "bedbug-pest-control.jpg",
    desc: "Bed bugs are very disgusting as they easily hide due to their small size. Also, their brown body color helps them in camouflage. The pest sucks blood from human and animal bodies. Wooden furniture is their favorite habitat.",
  },
];

const reviews = [
  {
    text: "⭐⭐⭐⭐⭐ I contacted Elix Pest Control for a cockroach infestation, and their service was outstanding. The team was knowledgeable, courteous, and highly efficient. Within days, the problem was under control. I would definitely recommend them to friends and family.",
    author: "Aashu Goregaon",
    title: "",
  },
  {
    text: "⭐⭐⭐⭐⭐ Reliable, affordable, and highly effective. Elix Pest Control delivered exactly what they promised. The team was well-trained, punctual, and focused on solving the issue completely.",
    author: "Ankita Bandra",
    title: "",
  },
];

const clients = [
  {
    file: "birla.jpg",
    alt: "Birla",
  },
  {
    file: "dgs.jpg",
    alt: "DGS",
  },
  {
    file: "gjepc.jpg",
    alt: "GJEPC",
  },
  {
    file: "phoenix.jpg",
    alt: "Phoenix Mall",
  },
  {
    file: "shyam.jpg",
    alt: "Shyam Milk Dairy",
  },
  {
    file: "sonata.jpg",
    alt: "Sonata Finance",
  },
];

const faqs = [
  {
    q: "Which is a good pest control company near me in Mumbai?",
    a: `Elix Pest Control is based in Andheri East and treats homes, housing societies and businesses across ${site.cities.slice(0, -1).join(", ")} and ${site.cities.at(-1)}. Call ${site.phoneDisplay} between ${site.hoursSpoken}, any day, for a free inspection.`,
  },
  {
    q: "How much does it cost for pest control services?",
    a: "Basic pest control in Mumbai usually costs between Rs. 600 and Rs. 1,400. The price depends on the pest, the size of the property, how heavy the infestation is, and whether you choose a one-time or yearly plan. We inspect free and confirm the price first.",
  },
  {
    q: "What chemicals do they use for pest control?",
    a: "We use government-approved, eco-friendly chemicals and gel-based treatments that are safe for people and pets when applied as directed. Our technicians are trained to apply these chemicals in a way that is effective yet safe.",
  },
  {
    q: "How often should I get pest control done?",
    a: "For general pest prevention, we recommend quarterly treatments. However, if you have a severe infestation, monthly treatments may be needed initially. For specific pests like termites, annual inspections are recommended.",
  },
  {
    q: "Is the pest control treatment safe for my family and pets?",
    a: "Yes, all our treatments use government-approved chemicals that are safe for your family and pets when applied correctly by our trained technicians. We'll advise you on any necessary precautions to take during and after the treatment.",
  },
];

export const metadata = pageMetadata({
  title: "Pest Control Services in Mumbai – Elix Pest Control",
  absoluteTitle: true,
  description:
    "Pest control near you in Mumbai — cockroach, bed bug, termite, mosquito and rodent treatment for homes, societies and offices. Book a free inspection.",
  path: "/",
});

export default function HomePage() {
  return (
    <div>
      <JsonLd data={faqSchema(faqs, pageUrl("/"))} />
      <HeroSlider />
      <section className="bg-gray-100 py-0">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4 relative pt-8 md:pt-0 md:-mt-12 z-10 pb-8">
            {[
              {
                num: "01",
                icon: `/wp-content/themes/elixpest/images/pest-control/icon/rupee.png`,
                title: "Budget-Friendly Service",
                desc: "We offer budget-friendly pest control & treatment services across Mumbai.",
              },
              {
                num: "02",
                icon: `/wp-content/themes/elixpest/images/pest-control/icon/clock.png`,
                title: "On-time, Every Time",
                desc: "Elix Pest provides the best pest control at On-time and every time services to you.",
              },
              {
                num: "03",
                icon: `/wp-content/themes/elixpest/images/pest-control/icon/team.png`,
                title: "Verified Team",
                desc: "All our pest control experts are police verified, intentionally trained, and skilled.",
              },
            ].map((item, index) => (
              <div key={index} className="w-full md:w-1/3 px-4 mb-6 md:mb-0">
                <div className="bg-white border border-gray-200 text-center p-10 relative overflow-hidden group hover:border-theme-colored2 transition-colors">
                  <div
                    className="absolute top-4 left-6 text-6xl font-bold text-gray-100 leading-none group-hover:text-theme-colored2/10 transition-colors select-none"
                    style={{
                      fontFamily: "var(--font-slab), serif",
                    }}
                  >
                    {item.num}
                  </div>
                  <div className="relative z-10">
                    <Img src={item.icon} alt={item.title} className="w-12 h-12 mx-auto mb-5" />
                    <p
                      className="uppercase font-bold text-base mb-3 text-[#333]"
                      style={{
                        fontFamily: "var(--font-slab), serif",
                      }}
                    >
                      {item.title}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaStripDark />
      <section id="services" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              Best Pest Control in <span className="text-theme-colored2">Mumbai</span>
            </h1>
            <Divider className="mx-auto mb-5" />
            <div className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
              <p>
                If you own a residential or commercial property in Mumbai and annoying pests keep
                increasing your expenses then we, at Elix Pest can aid you with sure-shot solutions
                for getting rid of these pests. We're a trusted and established pest control company
                that provides 100% safe, hygienic, secure, and the{" "}
                <strong>best pest control in Mumbai</strong>, Maharashtra at a cost-effective price.
                Elix Pest's in-house team has experienced, friendly behavior, police verified, and
                expert pest control technicians who will help to remove any kinds of dangerous pests
                at your residential or commercial properties. We employ several types of treatments
                such as residual disinfection, pre-construction treatment, post-construction
                treatment, etc. We provide all-around protection to your properties from pests.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap -mx-4">
            <div className="w-full md:w-4/12 px-4 mb-8">
              <Img
                className="w-full h-auto"
                src={`/wp-content/themes/elixpest/images/pest-control/services/commercial-pest-control.jpg`}
                alt="Commercial Pest Control Mumbai"
              />
              <h2
                className="font-roboto font-semibold text-[18px] mt-5 mb-4"
                style={{
                  fontFamily: "var(--font-body), sans-serif",
                }}
              >
                <Link
                  href="/commercial-pest-control"
                  className="hover:text-theme-colored2 transition-colors"
                >
                  Commercial Pest Control
                </Link>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Keep pests and diseases away from your commercial area through our excellent pest
                control service in Mumbai. We have a group of highly trained professionals to help
                you get rid of pests at your workplace. Our team is well-trained and government
                certified which means your work is in the right hands.
              </p>
              <Link
                href="/commercial-pest-control"
                className="text-theme-colored2 font-semibold text-sm uppercase hover:text-black transition-colors"
              >
                read more →<span className="sr-only"> about commercial pest control</span>
              </Link>
            </div>
            <div className="w-full md:w-4/12 px-4 mb-8">
              <Img
                className="w-full h-auto"
                src={`/wp-content/themes/elixpest/images/pest-control/services/residential-pest-control.jpg`}
                alt="Residential Pest Control Mumbai"
              />
              <h2
                className="font-roboto font-semibold text-[18px] mt-5 mb-4"
                style={{
                  fontFamily: "var(--font-body), sans-serif",
                }}
              >
                <Link
                  href="/residential-pest-control"
                  className="hover:text-theme-colored2 transition-colors"
                >
                  Residential Pest Control
                </Link>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                A home is a place for family, not for uninvited pests. With our well-researched
                techniques, you can keep pests away from your residential area and can live without
                the need to worry about pests. With Elix Pest, you can be assured of an excellent
                pest control service with the most professional workforce.
              </p>
              <Link
                href="/residential-pest-control"
                className="text-theme-colored2 font-semibold text-sm uppercase hover:text-black transition-colors"
              >
                read more →<span className="sr-only"> about residential pest control</span>
              </Link>
            </div>
            <div className="w-full md:w-4/12 px-4 mb-8">
              <div className="bg-theme-colored2 p-6">
                <h3 className="text-white text-2xl font-semibold mt-0 mb-5">Book Your Time Now!</h3>
                <SidebarForm buttonClass="bg-[#252525] text-white font-semibold py-2.5 px-5 uppercase text-sm hover:bg-black transition-colors ml-[5%]" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="bg-gray-100 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              We Provide the following{" "}
              <span className="text-theme-colored2">Pest Control Services</span>
            </h2>
            <Divider className="mx-auto mb-5" />
            <div className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
              <p>
                We, at Elix Pest, are the most trusted and reliable{" "}
                <strong>pest control company in Mumbai</strong> that saves you and your valuable
                property from several dangerous pests across Mumbai, Maharashtra. We will help you
                to get rid of various pests such as bed bugs, cockroaches, termites, mosquitoes,
                etc. Click on{" "}
                <Link href="/services" className="text-theme-colored2 hover:underline">
                  our services
                </Link>{" "}
                to check services.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap -mx-4">
            {pests.map((item, index) => (
              <div key={index} className="w-full sm:w-1/2 md:w-1/3 px-4 mb-8">
                <div className="group">
                  <div className="relative overflow-hidden">
                    <Link href={`/${item.id}-pest-control`}>
                      <Img
                        src={`/wp-content/themes/elixpest/images/pest-control/services/${item.img}`}
                        alt={item.title}
                        className="w-full h-auto transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                  <h3 className="text-xl font-semibold mt-5 mb-2.5 text-[#252525]">
                    <Link
                      href={`/${item.id}-pest-control`}
                      className="hover:text-theme-colored2 transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed text-sm">{item.desc}</p>
                  <Link
                    href={`/${item.id}-pest-control`}
                    className="inline-block bg-theme-colored2 text-white text-xs px-4 py-2 hover:bg-[#c0103b] transition-colors"
                  >
                    Read more<span className="sr-only"> about {item.title}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaStripDark />
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              We are an Established{" "}
              <span className="text-theme-colored2">Pest Control Services</span> Provider in Mumbai
            </h2>
            <Divider className="mb-6" />
          </div>
          <div className="flex flex-wrap -mx-4">
            <div className="w-full md:w-1/2 px-4 mb-8 md:mb-0">
              <p className="text-gray-600 mb-5 leading-relaxed">
                The professionals at Elix Pest have gained years of experience in pest control
                services in Mumbai. Now, we have become one of the major pest control brands in
                India. Our committed approach yet friendly behavior, advanced working method, and
                on-time quality service have made us the most trusted and the{" "}
                <strong>best pest control in Mumbai</strong>. It is our persistence service that has
                made us one among many. We're a well-known and the most trusted pest control
                services provider because of the below points;
              </p>
              <ul className="space-y-2.5 text-gray-600">
                {[
                  "We offer secure pest control solutions to customers,",
                  "Usage of eco-friendly and government-approved chemicals.",
                  "We save the time of our clients with on-time, accuracy, and perfection of work.",
                  "We use modern technology and products for faster pest removal.",
                  "Our pest control services ensure the removal of pests.",
                  "We have ISO certification and tie-up with the best pest control services in India.",
                  "We offer cost-effective pest control to customers not only in Mumbai but across Maharashtra, India.",
                  "We have professional pest control technicians and well-friendly behavior towards the customers.",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-theme-colored2 mr-2.5 mt-1 font-bold">»</span>
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full md:w-1/2 px-4">
              <h3 className="uppercase text-xl font-semibold mt-0 mb-5">
                Best Pest Control Services <span className="text-theme-colored2">Near Me</span>
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                It is crucial to hire the most effective pest control near me if the infestation
                becomes very high. You need to keep some factors in mind before you hire the best
                pest control company in Mumbai.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                The company must possess a competitive edge and offer quality service. Research
                thoroughly about the previous projects done by the company before you hire the best
                pest control Mumbai or other locations in Maharashtra.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Read the customer reviews of the company.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Elix Pest stands in the first position in all aspects when you look for pest
                treatment in Mumbai. We pledge to protect you from all potential harms at your
                residence and working place.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="relative py-20 bg-black"
        style={{
          backgroundImage: `url('/wp-content/themes/elixpest/images/bg/bg1.jpg')`,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-white text-3xl font-bold mb-4">See Our Awesome Works</h2>
            <Divider className="mx-auto mb-5" />
            <p className="text-white text-base max-w-2xl mx-auto leading-relaxed">
              As a leading pest control treatment provider across Mumbai, India - Elix Pest, offers
              pest treatment for both commercial and residential areas.
            </p>
          </div>
          <div className="flex flex-wrap text-center">
            {stats.map((item, index) => (
              <div key={index} className="w-full sm:w-1/2 md:w-1/4 px-4 mb-8 md:mb-0">
                <div className="text-white">
                  <i className={`fa ${item.icon} text-4xl mb-5 block`} />
                  <p className="text-5xl font-semibold mb-4 leading-none">{item.count}</p>
                  <p className="uppercase font-semibold text-base tracking-widest">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 md:pl-[16.66%]">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              The Most Popular Pest Control Provider in{" "}
              <span className="text-theme-colored2">Mumbai</span>
            </h2>
            <Divider className="mb-6" />
          </div>
          <div className="text-gray-600 leading-relaxed space-y-5 md:pl-[16.66%]">
            <p>
              Are you looking for the <strong>best pest control in Mumbai</strong>? Then, you have
              landed in the right place. Elix Pest is the most trusted and esteemed pest control
              services company located in Mumbai, offers the best and sustainable service to our
              clients at affordable costs. We are certified by the ISO (International Organization
              for Standardization) which makes us different from others. Read below to learn more
              about our pest control services in Mumbai.
            </p>
            <h2 className="text-2xl font-bold text-black mt-8 mb-4">
              Provide 100% Safe and Hygienic Pest Control Treatments in Mumbai
            </h2>
            <p>
              <a
                href="https://en.wikipedia.org/wiki/Pest_control"
                target="_blank"
                rel="noreferrer"
                className="text-theme-colored2 hover:underline"
              >
                Pest control
              </a>{" "}
              is the most common problem that is faced in every household and creates a big
              challenge as they are not only annoying but also harmful in various ways. Elix Pest
              has come up with the solutions of pest control in the best way possible as well as
              with a holistic approach. We have an experienced team of technicians who are experts
              in this field as they are well trained.
            </p>
            <p>
              At Elix Pest, we provide the <strong>best pest control services in Mumbai</strong>, as
              well as to the other location such as Thane, Navi Mumbai, and Pune areas near me in
              Maharashtra, India. We offer all types of pest control solutions to the various pests
              that are such as mosquito pest control, cockroach pest control, bed bugs pest control,
              termite pest control (both Pre/Post Construction), wood borer pest control, rodents
              (rats) pest control, spider pest control, pest control for flies, and lizard pest
              control, etc.
            </p>
            <p>
              Elix Pest has been in-house team of expert pest technicians. They are polite, friendly
              behavior, trained, and have many years of experience in his field. Our team will
              identify the specific pest control problem faced by our clients in Mumbai and do the
              best possible solutions to remove those pest at your place. It is easy to book our
              pest control service by contacting our team at +91 94246 66660 or send us an email at
              info@elixpest.com and scheduling the timing with all information with transparency.
              The service we provide is flexible according to the needs of our customers. Also, we
              provide after services to avoid any future problems for the customers.
            </p>
            <h2 className="text-2xl font-bold text-black mt-8 mb-4">
              Pest Control for Residential Near Me
            </h2>
            <p>
              Pests in residential areas are growing numbers and continue to double if not
              controlled or proper measures are taking against them. Some of the pests are harmful
              as they spread diseases as well as damage the properties such as furniture, tables,
              chairs, sofa, and more. Many people take it easy and are unaware of the facts of the
              harmful effects of pests. At Elix Pest, we are concerned and work for pest-free
              residents which are harmful to the people.
            </p>
            <p>
              All the measures that we take keep the safety of people in mind because pest control
              includes the use of chemicals and we ensure that we are doing our best by using
              natural as well as certified chemicals by the labs. Our company is a leading pest
              control service in Mumbai as we have years of experience in the{" "}
              <strong>best pest control treatment</strong> and the service provided to our customers
              helps them in different ways. Our{" "}
              <Link
                href="/residential-pest-control"
                className="text-theme-colored2 hover:underline"
              >
                residential pest control services in Mumbai
              </Link>{" "}
              include flats, housing colonies, society, bungalows, row buildings, and many more. If
              you are leaving in a society the possible outcome of not controlling pests could
              become harmful for the people around nearby flats as well.
            </p>
            <p>
              Our goal is to provide a 360-degree safe{" "}
              <strong>pest control service in Mumbai</strong>, Thane, Navi Mumbai, and Pune for
              residential as well as other parts as per their performances and specific time range
              which would be best suitable for them. Our pest control for residential home services
              is affordable with the best professional services quality which makes it unique
              because it is hard to find both. Our experienced team is ready to work for your
              residents at any time and as fast as possible with safe and secure services to your
              home.
            </p>
            <h2 className="text-2xl font-bold text-black mt-8 mb-4">
              Pest Control for Commercial in Mumbai
            </h2>
            <p>
              Pests control has also become a big challenge in commercial properties because of its
              harmful side effects. These properties are prone to pests with harmful side effects as
              it is always crowded and ineffective measures are taken by the property holder. It can
              be harmful to the people working at the business as well as canteens due to the
              disease-spreading property of pests. The second problem that is being faced due to
              pests is that it disturbs the environment of the workplace or office area. How
              unhealthy it will look if any of your clients or customer would encounter any pest in
              your workplace. They multiply so fast that the decision to control them becomes urgent
              as they can destroy office property which is important to preserve. And the common
              viral diseases spread through it can decrease the productivity of work at the office
              and also represents the irresponsibility of the owner.
            </p>
            <p>
              Elix Pest has worked for various commercial clients that are happy with our services.
              Our team is better at handling situations such as how to execute the whole process
              with safety and security in every way because of years of experience. As we're
              well-known and trusted for both residential and{" "}
              <Link href="/commercial-pest-control" className="text-theme-colored2 hover:underline">
                commercial pest control company in Mumbai
              </Link>
              . Elix Pest, Mumbai based pest control service provider also provides eco-friendly and
              pest-free environment services at your place near in Navi Mumbai, Thane, and Pune
              location. We are known as the popular and the{" "}
              <strong>best pest control solution provider in Mumbai</strong> because of our work
              quality, good behavior, punctuality, and best quality services. We offer our services
              across Mumbai and especially in local areas like Virar, Nalasopara, Bhayandar, Mira
              Road, Dahisar, Borivali, Kandivali, Goregaon, Andheri, Jogeshwari, Bandra, Dadar,
              Mumbai Central, Grant Road, Churchgate, Nariman Point, Thane, Navi Mumbai, Kalyan, and
              nearby locations.
            </p>
            <p>
              We use effective approaches for commercial pest control and provide assured pest
              control services in Mumbai, we end the problem with permanent solutions so that the
              client will not have to face the problem shortly. Our{" "}
              <strong>commercial pest control in Mumbai</strong> include construction, restaurants,
              hypermarket/ supermarket, schools, offices, manufacturing and processing plants,
              shops, hospitals, and many more.
            </p>
            <p>
              For this, we have different solutions as well as services that are long-term based and
              would be best suitable for your commercial place. All of our services are eco-friendly
              and include all permanent solutions to the problem so that you don't have to worry
              anymore about it. We are concerned about the harmful effects of pests and the people
              who are unaware of them. Elix Pest come up with solutions after facing challenges that
              were to bring the best services to your residential or commercial places at such low
              costs. Our motive is to make easily accessible{" "}
              <strong>pest control near me in Mumbai</strong> to people without worry.
            </p>
            <p>
              So that people could know the need for such measures that should be taken for better
              living. There are various other services providers but we stand alone with the
              customer base that trusts us with our products and is happy with our services. This is
              due to executing the task in a very prominent way that would bring effective results.
              For any pest control-related queries and{" "}
              <strong>pest control services in Mumbai</strong> feel free to contact us at
              +91 94246 66660 or send an email info@elixpest.com and our team will do its best to
              guide you and solve your queries.
            </p>
          </div>
        </div>
      </section>
      <CtaStripDark />
      <section
        className="py-16 md:py-20"
        style={{
          backgroundImage: `url('/wp-content/themes/elixpest/images/bg/bg1.jpg')`,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="bg-white/90 p-10 shadow-lg">
            <div className="text-center mb-12">
              <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
                Our <span className="text-theme-colored2">Client's</span> Say
              </h2>
              <div
                className="w-20 mx-auto mb-5"
                style={{
                  borderTop: "2px solid #f2184f",
                  borderBottom: "2px solid #f2184f",
                  height: "6px",
                }}
              />
              <p className="text-gray-600">
                Clients are talking about our work quality, On-time delivery, and behavior of our
                highly trained professionals team.
              </p>
            </div>
            <div className="flex flex-wrap -mx-4">
              {reviews.map((item, index) => (
                <div key={index} className="w-full md:w-1/2 px-4 mb-6">
                  <div className="bg-white border border-gray-200 p-8 relative">
                    <p className="text-gray-600 mb-6 leading-relaxed">{item.text}</p>
                    <div className="flex justify-end items-center">
                      <div className="text-right mr-4">
                        <p className="font-semibold text-base text-gray-800">{item.author}</p>
                        {item.title && <p className="text-theme-colored2 text-sm">{item.title}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section
        id="reservation"
        className="relative py-16 md:py-20"
        style={{
          backgroundImage: `url('/wp-content/themes/elixpest/images/bg/bg1.jpg')`,
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-wrap -mx-4">
            <div className="w-full md:w-1/3 px-4 mb-8 md:mb-0">
              <h2 className="text-white text-2xl font-semibold mt-8 mb-4">Book Your Time Now!</h2>
              <div className="w-20 h-0.5 bg-theme-colored2 mb-5 relative">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-3 h-3 border-[3px] border-theme-colored2 bg-transparent rotate-45" />
              </div>
              <p className="text-white text-lg leading-relaxed">
                Send us your requirement by submitting the form. Our contact person will get in
                touch with you soon.
              </p>
            </div>
            <div className="w-full md:w-2/3 px-4">
              <div className="mt-10">
                <WideForm />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-100 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-extrabold uppercase text-2xl md:text-3xl mb-4">
              Frequently Asked Questions <span className="text-theme-colored2">(FAQ)</span>
            </h2>
            <Divider className="mx-auto" />
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>
      <section className="bg-gray-100 py-10 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8">
            {clients.map((item, index) => (
              <Link key={index} href="/clients">
                <Img
                  src={`/wp-content/themes/elixpest/images/clients/${item.file}`}
                  alt={item.alt}
                  className="h-10 object-contain opacity-70 hover:opacity-100 transition-opacity"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
