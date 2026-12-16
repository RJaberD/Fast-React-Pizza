// IN KODE ASLI HAST KE BEXATERE FILTER BOODAN API HAME CHI BGA RAF

// export async function getAddress({ latitude, longitude }) {
//   const res = await fetch(
//     // `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}`,
//     `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
//   );
//   if (!res.ok) throw Error("Failed getting address");

//   const data = await res.json();
//   return data;
// }

// services/apiGeocoding.js

export async function getAddress({ latitude, longitude }) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1&accept-language=en`,
  );

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("تعداد درخواست‌ها زیاد است، لطفاً کمی صبر کنید");
    }
    throw new Error("خطا در دریافت آدرس");
  }

  const data = await response.json();
  return data;
}
