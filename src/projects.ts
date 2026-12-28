export const projects = [
  {
    name: "CityTours.sg",
    title: "One booking flow across travel suppliers",
    image: "/citytours.jpg",
    alt: "CityTours search for activities, hotels and transportation in Singapore",
    details: {
      "My role":
        "I developed the booking APIs and worked on both the administrative interface and the backend of the CMS.",
      Challenge:
        "Each supplier required different booking details and returned information in its own format. Without a common interface, the website would need separate booking logic for every supplier.",
      "How I handled it":
        "I built one API for the website. It routes bookings to the right supplier, translates each request into the required format and returns a consistent response.",
      Outcome:
        "The website can follow the same booking process across suppliers. I can handle supplier-specific changes in the backend.",
    },
  },
  {
    name: "Aero Globe Indonesia",
    title: "Flights, hotels, trains and Umrah packages",
    image: "/aeroglobe.jpg",
    alt: "Aero Globe Indonesia flight search from Jakarta to Bali",
    details: {
      "My role":
        "I worked on the booking APIs, supplier integrations and CMS for a travel platform serving the Indonesian market.",
      Challenge:
        "A train ticket requires different information from a hotel stay or an Umrah package. The platform needed to accommodate those differences across four travel products.",
      "How I handled it":
        "I used a shared booking API to route requests by product and supplier. I handled each provider’s requirements in the backend so the website could submit the details relevant to each trip.",
      Outcome:
        "Travelers in Indonesia can book flights, hotels, train tickets and Umrah packages on one platform.",
    },
  },
  {
    name: "Arrangge",
    title: "Airport lounges, eSIMs, transport, activities and travel insurance",
    image: "/arrangge-cms.png",
    alt: "Anonymized mockup of the Arrangge CMS booking dashboard",
    details: {
      "What travelers can book":
        "Travelers can reserve airport lounge access, buy eSIM plans, arrange transport and book activities. Arrangge also offers international travel insurance as a minimum viable product (MVP).",
      "My role":
        "I built the booking backend and developed both the interface and backend of the CMS. My work on the customer website was limited to the services behind it.",
      Challenge:
        "The insurance MVP needed to support multiple insurers and online payments. The same booking rules had to apply whether a request came from the customer website or the CMS.",
      "How I handled it":
        "I routed both channels through one booking service that translates requests for each insurer and standardizes their responses. I also integrated a payment gateway into the booking flow.",
      Outcome:
        "The MVP supports international travel insurance bookings across multiple providers. Staff can review bookings and payment status in the CMS.",
    },
  },
  {
    name: "Toko Budi Murni",
    title: "Live client project · Installment-only checkout",
    image: "/budi-murni-dashboard.png",
    alt: "Toko Budi Murni admin dashboard showing sales and order status",
    url: "https://tokobudimurni.com",
    details: {
      "Live client project":
        "I built and deployed an online store for Toko Budi Murni. The store offers installment payments as its only checkout option.",
      Challenge:
        "The store needed to offer customers credit while keeping control over how much each person could spend.",
      "How I handled it":
        "I built the checkout around individual credit limits. An administrator assigns each customer a limit, and customers can make installment purchases within that limit.",
      "Role-based access control (RBAC)":
        "I grouped permissions by staff role. Administrators can assign roles to control which parts of the store dashboard each staff member can see and which actions they can take.",
      "Store operations":
        "Staff can filter the dashboard by date to review revenue, order status and new customer activity.",
    },
  },
  {
    name: "Online Store",
    title:
      "Production-ready platform · Multiple warehouses and wholesale pricing",
    image: "/storefront.png",
    alt: "Online Store homepage with featured products, categories and promotions",
    storefront: true,
    screens: [
      {
        name: "Storefront layout",
        image: "/store-layout.png",
        alt: "Administrators can update the homepage banner, show or hide sections and set the order shoppers see them in.",
      },
      {
        name: "Brand management",
        image: "/store-brand.png",
        alt: "Staff can update the storefront logo, sign-in page logo and browser icon independently.",
      },
      {
        name: "Shipping and pickup",
        image: "/store-delivery.png",
        alt: "Staff can set the store’s delivery fee, choose pickup as the default and control which couriers appear at checkout.",
      },
      {
        name: "Payment settings",
        image: "/store-payment.png",
        alt: "Administrators can select one active payment gateway and configure the payment mode and supported currencies. This preview omits credentials.",
      },
    ],
    details: {
      "Independent development":
        "I continued developing the platform independently after launching Toko Budi Murni. This production-ready version has its own storefront and a broader set of retail and wholesale features.",
      Challenge:
        "The store needed to handle different payment preferences, stock across multiple warehouses and separate pricing for wholesale customers.",
      "Checkout and inventory":
        "I added three ways to pay: account balance, installments and online payments through Midtrans. Staff can manage inventory across multiple warehouses and set wholesale prices.",
      "Role-based access control (RBAC)":
        "Administrators can define permissions for each role and assign those roles to staff. This lets the store delegate day-to-day tasks without granting everyone full administrative access.",
      "Email and storefront customization":
        "I gave administrators control over email templates and the storefront layout. They can edit email templates, switch storefront templates and rearrange page sections directly in the admin panel without asking a developer to change the code.",
      "Monitoring and troubleshooting":
        "I added a queue monitor so administrators can check background jobs. Audit logs show who changed what, while integration logs help staff trace issues with external services.",
      Performance:
        "I implemented caching so the platform can reuse frequently requested data instead of retrieving it for every request.",
    },
  },
  {
    name: "Filld.com.au",
    category: "Healthcare",
    color: "#9ebfb5",
    title: "Faster access to healthcare records",
    details: {
      Challenge:
        "Staff needed access to records while documents were being processed.",
      "My contribution":
        "I made it possible to search records without waiting for document processing to finish.",
      Outcome:
        "Staff can look up a record while other documents are still being prepared.",
      "Who it helps": "Healthcare staff looking up records",
    },
  },
  {
    name: "MiniPack Smart Campus",
    image: "/minipack.png",
    alt: "MiniPack dashboard showing student enrollment and course registration",
    migration: "/campus-migration.png",
    title: "A production-ready academic platform I built independently",
    details: {
      "My role":
        "I was the sole developer of MiniPack Smart Campus. I analyzed the university’s requirements, designed the workflows, wrote the code and implemented the system.",
      Challenge:
        "The university needed to replace a legacy portal while keeping course registration, grades and national reporting in sync.",
      "What I built":
        "Students can register for courses through their semester study plan (KRS), view their semester grades (KHS) and take part in course discussions. I also built direct synchronization with PDDIKTI Feeder for national academic reporting.",
      Outcome:
        "I delivered a production-ready platform for students and academic staff. The new system improved overall application performance by 70% compared with the previous portal.",
    },
  },
];

export const gallery = [
  {
    name: "Pekanbaru Waste Bin Map",
    image: "/gis.jpeg",
    alt: "An interactive map showing the distribution of waste bins across Pekanbaru",
  },
  {
    name: "PasarJempol",
    image: "/pasarjempol.png",
    alt: "Online storefront on desktop, tablet and mobile",
  },
  {
    name: "Efarina Hospital",
    image: "/simrs.jpeg",
    alt: "Hospital dashboard for staff records, assessments and reports",
  },
  {
    name: "CAT UPP",
    image: "/CAT.png",
    alt: "Computer-based testing dashboard with a question bank and exam classes",
  },
  {
    name: "WS Client",
    image: "/wsclient1.png",
    alt: "University sign-in page for UIN Sultan Syarif Kasim Riau",
  },
];
