import auImg from "@/assets/stores/aurangabad.webp";
import bhuImg from "@/assets/stores/bhubaneswar.png";
import guwImg from "@/assets/stores/guwahati.png";
import kolDiamondImg from "@/assets/stores/kolkata-diamond.png";
import kolBhawaniImg from "@/assets/stores/kolkata-bhawanipore.png";
import lkoImg from "@/assets/stores/lucknow.png";
import nagImg from "@/assets/stores/nagpur.png";
import nashImg from "@/assets/stores/nashik.png";
import patImg from "@/assets/stores/patna.png";
import puneImg from "@/assets/stores/pune.png";
import raipurImg from "@/assets/stores/raipur.webp";
import siliguriImg from "@/assets/stores/siliguri.webp";
import vizagImg from "@/assets/stores/visakhapatnam.webp";

export type Store = {
  code: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  image?: string;
  manager?: string;
  email?: string;
  note?: string;
};

export const stores: Store[] = [
  {
    code: "6068",
    name: "HomeTown Aurangabad – Prozone Mall",
    address: "1st Floor, Unit No. F-10, Prozone Mall, Plot P-80, API Compound, MIDC, Chikalthana",
    city: "Aurangabad",
    state: "Maharashtra",
    pincode: "431210",
    phone: "+91-8856046464",
    image: auImg,
    manager: "Azam Qazi",
    email: "azam.qazi@praxisretail.in",
  },
  {
    code: "6036",
    name: "HomeTown Bhubaneswar – Janpath Satyanagar",
    address: "Santosh Plaza, No. 5, Janpath Road, Opposite Kendriya Vidyalaya, Satya Nagar",
    city: "Bhubaneswar",
    state: "Odisha",
    pincode: "751007",
    phone: "+91-7008960212",
    image: bhuImg,
    manager: "Alok Ranjan Sahoo",
    email: "alok.sahoo@praxisretail.in",
  },
  {
    code: "6098",
    name: "HomeTown Guwahati – Surekha Commercial",
    address:
      "Surekha Commercial Complex, Inest Tower, Plot No. 2B, Lachit Nagar Main Road, Ulubari",
    city: "Guwahati",
    state: "Assam",
    pincode: "781007",
    phone: "+91-9101635732",
    image: guwImg,
    manager: "Firoze Tauhid",
    email: "firoze.tauhid@praxisretail.in",
  },
  {
    code: "6357",
    name: "HomeTown Kolkata – Diamond Plaza",
    address:
      "3rd Floor, Diamond Plaza, 68 Jessore Road, Satgachi, Near Nager Bazaar, South Dum Dum",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700055",
    phone: "+91-9007392676",
    image: kolDiamondImg,
    manager: "Niladri Sanyal",
    email: "niladri.sanyal@praxisretail.in",
  },
  {
    code: "6352",
    name: "HomeTown Kolkata – Bhawanipore Homeland Mall",
    address:
      "2nd Floor, Merlin Homeland Mall, 18B, Ashutosh Mukherjee Road, Lala Lajpat Rai Sarani, Bhowanipore",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "700020",
    phone: "+91-9836217844",
    image: kolBhawaniImg,
    manager: "Sarbajit Dutta Gupta",
    email: "sarbajit.gupta@praxisretail.in",
  },
  {
    code: "6140",
    name: "HomeTown Lucknow – Gomti Nagar",
    address:
      "Plot No. 48 BV / 384, Vibhuti Khand, Faizabad Road, Opposite Sushma Hospital / Apna Bazaar, Gomti Nagar",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pincode: "226010",
    phone: "+91-9559406777",
    image: lkoImg,
    manager: "Ashutosh Aurora",
    email: "ashutosh.arora@praxisretail.in",
  },
  {
    code: "6343",
    name: "HomeTown Nagpur – Landmark Tower",
    address:
      "3rd Floor, Landmark Building, Plot No. 5 & 6, Wardha Road, Above Big Bazaar, Sahu Colony, Ramdaspeth",
    city: "Nagpur",
    state: "Maharashtra",
    pincode: "440012",
    phone: "+91-9752412838",
    image: nagImg,
    manager: "Manoj Rout",
    email: "manoj.raut@praxisretail.in",
  },
  {
    code: "6063",
    name: "HomeTown Nashik – City Centre Mall",
    address: "2nd Floor, City Centre Mall, Untwadi Road, Lavate Nagar, Parijat Nagar",
    city: "Nashik",
    state: "Maharashtra",
    pincode: "422009",
    phone: "+91-8446886473",
    image: nashImg,
    manager: "Sudhir Salian",
    email: "sudhir.salian@praxisretail.in",
  },
  {
    code: "6139",
    name: "HomeTown Patna – Bhavya Iconic Tower",
    address: "Plot No. 87, Bhavya Iconic Tower, Gola Road Crossing, Bailey Road, Danapur",
    city: "Patna",
    state: "Bihar",
    pincode: "801503",
    phone: "+91-9709472180",
    image: patImg,
    manager: "Abhishek Mishra",
    email: "abhishek.mishra@praxisretail.in",
  },
  {
    code: "6150",
    name: "HomeTown Pune – Seasons Mall",
    address: "Seasons Mall, Magarpatta Police Station Road, Magarpatta City, Hadapsar",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411013",
    phone: "+91-7710066783",
    image: puneImg,
    manager: "Sujit Trimbak Chautmahal",
    email: "sujit.chautmahal@praxisretail.in",
  },
  {
    code: "6144",
    name: "HomeTown Raipur – City Center Mall Pandri",
    address:
      "1st Floor, Chhattisgarh City Center Mall, Opposite EPF Building, Pandri Road, Devendra Nagar, Pandri",
    city: "Raipur",
    state: "Chhattisgarh",
    pincode: "492001",
    phone: "+91-9406412902",
    image: raipurImg,
    manager: "Shankar Barman",
    email: "shankar.barman@praxisretail.in",
  },
  {
    code: "6346",
    name: "HomeTown Siliguri – Cosmos Mall",
    address: "3rd Floor, Cosmos Mall, 2nd Mile, Sevoke Road, Dasrath Pally, Bhanu Nagar",
    city: "Siliguri",
    state: "West Bengal",
    pincode: "734001",
    phone: "+91-9832072365",
    image: siliguriImg,
    manager: "Himansu Sekhar Nayak",
    email: "himansu.nayak@praxisretail.in",
  },
  {
    code: "6095",
    name: "HomeTown Visakhapatnam – CMR Central Mall",
    address:
      "2nd Floor, CMR Central Mall, Survey No. 67, 1-35 Rama Talkies Road, Opposite Swarna Bharati Indoor Stadium, New Resapuvanipalem, Maddilapalem",
    city: "Visakhapatnam",
    state: "Andhra Pradesh",
    pincode: "530013",
    phone: "+91-8008714448",
    image: vizagImg,
    manager: "Satyanarayana Reddy",
    email: "satyanarayana.reddy@praxisretail.in",
  },
];
