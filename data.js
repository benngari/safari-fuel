// UPDATE MONTHLY from https://www.epra.go.ke/pump-prices (new prices start on the 15th)
const PERIOD = { from: "15 Dec 2026", to: "14 Jan 2027", ends: "2027-01-14" };
// town: [super petrol, diesel] in KSh per litre
const PRICES = {
Nairobi:[223.96,224.76],Mombasa:[220.81,221.61],Nakuru:[222.73,223.93],Eldoret:[223.51,224.71],Kisumu:[223.51,224.71],
Nyeri:[225.84,226.63],Narok:[225.86,226.65],Kakamega:[223.25,224.45],Lodwar:[229.90,231.10],Kilgoris:[225.40,226.60],
Marereni:[223.01,223.81],Dadaab:[232.56,233.36],Londiani:[222.82,224.01],Kiminini:[224.05,225.25],Iten:[223.51,224.71],
Malaba:[225.05,226.24],Mumias:[223.69,224.89],Muhoroni:[223.54,224.73],Endebes:[224.61,225.81],Kehancha:[226.46,227.66]
};
// [model, km per litre (estimate), fuel: 0 petrol, 1 diesel]
const CARS = [
["Toyota Vitz 1.0",18,0],["Suzuki Alto 660",20,0],["Mazda Demio 1.3",17,0],["Nissan Note 1.2",17,0],["Honda Fit 1.3",17,0],
["Toyota Passo 1.0",18,0],["Toyota Axio 1.5",14.5,0],["Toyota Fielder 1.5",14.5,0],["Toyota Probox 1.5",14,0],["Toyota Premio 1.8",13,0],
["Toyota Allion 1.5",14,0],["Subaru Impreza 1.6",13,0],["Toyota Sienta 1.5",14,0],["Mazda CX-5 2.0",12,0],["Nissan X-Trail 2.0",11,0],
["Subaru Forester 2.0",11.5,0],["Subaru Outback 2.5",10.5,0],["Toyota RAV4 2.0",11,0],["Toyota Harrier 2.0",11.5,0],["Mazda CX-5 2.2 diesel",15,1],
["Toyota Noah 2.0",11,0],["Toyota Hiace 2.8 diesel",10,1],["Toyota Hilux 2.4 diesel",11,1],["Isuzu D-Max 3.0 diesel",10.5,1],
["Toyota Prado 2.8 diesel",10,1],["Toyota Prado 2.7 petrol",8,0],["Land Cruiser V8 4.5 diesel",7,1]
];
