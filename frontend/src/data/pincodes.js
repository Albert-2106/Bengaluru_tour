// Local fallback data — mirrors backend JSON for offline/fast use
const PINCODES = [
  { pincode: "560001", area: "Bangalore GPO", locality: "MG Road", zone: "Central", district: "Bangalore Urban", taluk: "Bangalore North" },
  { pincode: "560002", area: "Shivajinagar", locality: "Shivajinagar", zone: "Central", district: "Bangalore Urban", taluk: "Bangalore North" },
  { pincode: "560003", area: "Rajajinagar", locality: "Rajajinagar", zone: "West", district: "Bangalore Urban", taluk: "Bangalore North" },
  { pincode: "560006", area: "Malleswaram", locality: "Malleswaram", zone: "West", district: "Bangalore Urban", taluk: "Bangalore North" },
  { pincode: "560008", area: "Sadashivanagar", locality: "Sadashivanagar", zone: "North", district: "Bangalore Urban", taluk: "Bangalore North" },
  { pincode: "560009", area: "Basavangudi", locality: "Basavangudi", zone: "South", district: "Bangalore Urban", taluk: "Bangalore South" },
  { pincode: "560010", area: "Jayanagar", locality: "Jayanagar", zone: "South", district: "Bangalore Urban", taluk: "Bangalore South" },
  { pincode: "560014", area: "Indiranagar", locality: "Indiranagar", zone: "East", district: "Bangalore Urban", taluk: "Bangalore East" },
  { pincode: "560016", area: "Koramangala", locality: "Koramangala", zone: "South", district: "Bangalore Urban", taluk: "Bangalore South" },
  { pincode: "560029", area: "Hebbal", locality: "Hebbal", zone: "North", district: "Bangalore Urban", taluk: "Bangalore North" },
  { pincode: "560034", area: "JP Nagar", locality: "JP Nagar", zone: "South", district: "Bangalore Urban", taluk: "Bangalore South" },
  { pincode: "560038", area: "Whitefield", locality: "Whitefield", zone: "East", district: "Bangalore Urban", taluk: "Bangalore East" },
  { pincode: "560041", area: "Marathahalli", locality: "Marathahalli", zone: "East", district: "Bangalore Urban", taluk: "Bangalore East" },
  { pincode: "560043", area: "Yelahanka", locality: "Yelahanka", zone: "North", district: "Bangalore Urban", taluk: "Yelahanka" },
  { pincode: "560045", area: "Electronic City", locality: "Electronic City", zone: "South", district: "Bangalore Urban", taluk: "Bangalore South" },
  { pincode: "560048", area: "BTM Layout", locality: "BTM Layout", zone: "South", district: "Bangalore Urban", taluk: "Bangalore South" },
  { pincode: "560052", area: "Banaswadi", locality: "Banaswadi", zone: "East", district: "Bangalore Urban", taluk: "Bangalore East" },
  { pincode: "560066", area: "Sanjaynagar", locality: "Sanjaynagar", zone: "North", district: "Bangalore Urban", taluk: "Bangalore North" },
  { pincode: "560099", area: "HSR Layout", locality: "HSR Layout", zone: "South", district: "Bangalore Urban", taluk: "Bangalore South" },
  { pincode: "560103", area: "Kadubeesanahalli", locality: "Kadubeesanahalli", zone: "East", district: "Bangalore Urban", taluk: "Bangalore East" },
];

export default PINCODES;
export const ZONES = [...new Set(PINCODES.map((p) => p.zone))].sort();