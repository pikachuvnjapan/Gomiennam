const place = (en, vi) => ({ en, vi });
const hcm = place('HCM', 'TP. Hồ Chí Minh');
const muiNe = place('Mui Ne', 'Mũi Né');
const camRanh = place('Cam Ranh', 'Cam Ranh');
const nhaTrang = place('Nha Trang', 'Nha Trang');
const daLat = place('Da Lat', 'Đà Lạt');
const vungTau = place('Vung Tau', 'Vũng Tàu');
const canTho = place('Can Tho', 'Cần Thơ');
const rachGia = place('Rach Gia', 'Rạch Giá');
const daNang = place('Da Nang', 'Đà Nẵng');
const standard = [[54, 1400000], [62, 1600000], [115, 3000000]];

export const transferFares = [
  { id: 'hcm-mui-ne', from: hcm, to: muiNe, fares: standard },
  { id: 'mui-ne-cam-ranh', from: muiNe, to: camRanh, fares: standard },
  { id: 'nha-trang-mui-ne', from: nhaTrang, to: muiNe, fares: standard },
  { id: 'mui-ne-da-lat', from: muiNe, to: daLat, fares: standard },
  { id: 'mui-ne-vung-tau', from: muiNe, to: vungTau, fares: standard },
  { id: 'hcm-vung-tau', from: hcm, to: vungTau, fares: [[38, 1000000], [46, 1200000], [92, 2400000]] },
  { id: 'hcm-can-tho', from: hcm, to: canTho, fares: standard },
  { id: 'hcm-rach-gia', from: hcm, to: rachGia, fares: [[85, 2200000], [92, 2400000], [231, 6000000]] },
  { id: 'da-lat-nha-trang', from: daLat, to: nhaTrang, fares: [[42, 1100000], [50, 1300000], [92, 2400000]] },
  { id: 'nha-trang-da-nang', from: nhaTrang, to: daNang, fares: [[169, 4400000], [185, 4800000], [385, 10000000]] },
  { id: 'hcm-nha-trang', from: hcm, to: nhaTrang, fares: [[100, 2600000], [108, 2800000], [231, 6000000]] },
  { id: 'hcm-da-lat', from: hcm, to: daLat, fares: [[92, 2400000], [100, 2600000], [231, 6000000]] },
];

export const tourGroups = [
  { title: place('Ho Chi Minh Tour', 'Tour từ TP. Hồ Chí Minh'), rows: [
    { route: place('Ho Chi Minh → Cu Chi Tunnels', 'TP. Hồ Chí Minh → Địa đạo Củ Chi'), fares: [[58, 1500000], [65, 1700000]] },
    { route: place('Ho Chi Minh → Mekong Delta Tour', 'TP. Hồ Chí Minh → Tour Đồng bằng sông Cửu Long'), fares: [[69, 1800000], [77, 2000000]] },
  ] },
  { title: place('Mui Ne Sightseeing', 'Tham quan từ Mũi Né'), rows: [
    { route: place('Mui Ne → Bau Trang (White Sand Dunes)', 'Mũi Né → Bàu Trắng (Đồi cát trắng)'), fares: [[30, 800000], [38, 1000000]] },
    { route: place('Mui Ne → Ta Cu Mountain', 'Mũi Né → Núi Tà Cú'), fares: [[46, 1200000], [54, 1400000]] },
  ] },
  { title: place('All Provinces Tour', 'Tour các tỉnh'), rows: [
    { route: place('8 hours – max 100 km', '8 giờ – tối đa 100 km'), fares: [[69, 1800000], [77, 2000000]] },
    { route: place('10 hours – max 100 km', '10 giờ – tối đa 100 km'), fares: [[85, 2200000], [92, 2400000]] },
  ] },
];

export const vehicles = [place('4-Seater', '4 chỗ'), place('7-Seater', '7 chỗ'), place('Limousine', 'Limousine')];
export const formatFare = ([usd, vnd]) => `${usd} USD (${vnd.toLocaleString('vi-VN')} VND)`;
export const getTransfer = id => transferFares.find(row => row.id === id);
