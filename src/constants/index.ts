export const COLORS = {
  deepGreen: "#10231F",
  emeraldGreen: "#16A36A",
  bloodRed: "#E5484D",
  softWhite: "#F5F7F6",
  primaryText: "#15211D",
};

export const BLOOD_GROUPS = [
  "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-",
];

export const BANGLADESH_DISTRICTS = [
  "Dhaka", "Chittagong", "Khulna", "Rajshahi", "Barisal", 
  "Sylhet", "Comilla", "Noakhali", "Gazipur", "Narayanganj",
  "Mymensingh", "Kushtia", "Jessore", "Rangpur", "Dinajpur",
  "Faridpur", "Bagerhat", "Jamalpur", "Lakshmipur", "Manikganj",
  "Munshiganj", "Naogaon", "Natore", "Netrokona", "Pabna",
  "Panchagarh", "Rajbari", "Satkhira", "Shafiganj", "Sirajganj",
  "Tangail", "Thakurgaon", "Habiganj", "Kishoreganj", "Brahmanbaria",
];

export const BANGLADESH_UPAZILAS: Record<string, string[]> = {
  Dhaka: "Dhaka, Narayanganj, Gazipur".split(", "),
  Chittagong: "Chattogram, Cox's Bazar, Bandarban".split(", "),
  Khulna: "Khulna, Jessore, Narail".split(", "),
  Rajshahi: "Rajshahi, Bogra, Natore".split(", "),
  Barisal: "Barisal, Patuakhali, Pirojpur".split(", "),
  Sylhet: "Sylhet, Moulvibazar, Habiganj".split(", "),
  Comilla: "Comilla, Brahmanbaria, Cumilla".split(", "),
  Noakhali: "Noakhali, Feni, Lakshmipur".split(", "),
  Gazipur: "Gazipur, Tongi, Sreepur".split(", "),
  Narayanganj: "Narayanganj, Sonargaon".split(", "),
  Mymensingh: "Mymensingh, Trishal, Phulpur".split(", "),
  Kushtia: "Kushtia, Khoksa, Kushtia Sadar".split(", "),
  Jessore: "Jessore, Jhenaidah, Magura".split(", "),
  Rangpur: "Rangpur, Dinajpur, Nilphamari".split(", "),
  Dinajpur: "Dinajpur, Panchagarh, Thakurgaon".split(", "),
  Faridpur: "Faridpur, Goalundo Ghat, Madaripur".split(", "),
  Bagerhat: "Bagerhat, Khulna, Mongla".split(", "),
  Jamalpur: "Jamalpur, Melandaha, Sarishabari".split(", "),
  Lakshmipur: "Lakshmipur, Ramganj, Ramu".split(", "),
  Manikganj: "Manikganj, Shahbazpur, Sadar".split(", "),
  Munshiganj: "Munshiganj, Sreenagar, Palash".split(", "),
  Naogaon: "Naogaon, Atrai, Patnitala".split(", "),
  Natore: "Natore, Gurudaspur, Sadar".split(", "),
  Netrokona: "Netrokona, Kamalganj, Sadar".split(", "),
  Pabna: "Pabna, Bhangura, Sadar".split(", "),
  Panchagarh: "Panchagarh, Balurghat, Sadar".split(", "),
  Rajbari: "Rajbari, Baliakandi, Sadar".split(", "),
  Satkhira: "Satkhira, Kaliganj, Sadar".split(", "),
  Shafiganj: "Shafiganj, Ghatail, Sadar".split(", "),
  Sirajganj: "Sirajganj, Kazipur, Ullapara".split(", "),
  Tangail: "Tangail, Ghatail, Sadar".split(", "),
  Thakurgaon: "Thakurgaon, Panchagarh, Sadar".split(", "),
  Habiganj: "Habiganj, Ajmiriganj, Sadar".split(", "),
  Kishoreganj: "Kishoreganj,karimganj, Sadar".split(", "),
  Brahmanbaria: "Brahmanbaria, Barura, Sadar".split(", "),
};