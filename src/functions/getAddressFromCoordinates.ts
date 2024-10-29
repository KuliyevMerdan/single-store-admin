export const getAddressFromCoordinates = async (
  lat: number,
  lng: number
): Promise<string> => {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`
  );
  const data = await response.json();

  if (data && data.address) {
    const { road, city, country } = data.address;
    return `${road ? road + ", " : ""}${city ? city + ", " : ""}${country}`;
  } else {
    return "Address not found";
  }
};
