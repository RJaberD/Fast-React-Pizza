import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAddress } from "../../services/apiGeocoding";

function getPosition() {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}
// IN KODE ASLI HAST KE BEXATERE FILTER BOODAN API HAME CHI BGA RAF

// export const fetchAddress = createAsyncThunk(
//   "user/fetchAddress",
//   async function () {
//     // 1) We get the user's geolocation position
//     const positionObj = await getPosition();
//     const position = {
//       latitude: positionObj.coords.latitude,
//       longitude: positionObj.coords.longitude,
//     };

//     // 2) Then we use a reverse geocoding API to get a description of the user's address, so we can display it the order form, so that the user can correct it if wrong
//     const addressObj = await getAddress(position);
//     const address = `${addressObj?.locality}, ${addressObj?.city} ${addressObj?.postcode}, ${addressObj?.countryName}`;

//     // 3) Then we return an object with the data that we are interested in
//     //PAYLOAD to the foolfild
//     return { position, address };
//   },
// );

export const fetchAddress = createAsyncThunk(
  "user/fetchAddress",
  async function () {
    // 1) گرفتن موقعیت مکانی
    const positionObj = await getPosition();
    const position = {
      latitude: positionObj.coords.latitude,
      longitude: positionObj.coords.longitude,
    };

    // 2) Reverse geocoding با Nominatim
    const addressObj = await getAddress(position);

    // 3) ساخت آدرس از ساختار address در Nominatim
    const addr = addressObj?.address || {};

    const road = addr.road || "";
    const neighbourhood =
      addr.neighbourhood || addr.suburb || addr.quarter || "";
    const city = addr.city || addr.town || addr.village || addr.county || "";
    const postcode = addr.postcode || "";
    const country = addr.country || "";

    const address = [road, neighbourhood, city, postcode, country]
      .filter(Boolean)
      .join(", ");

    // PAYLOAD to the fulfilled
    return { position, address };
  },
);
//====================================================================================================================

const initialState = {
  username: "",
  status: "idle",
  position: {},
  address: "",
  error: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateName(state, action) {
      state.username = action.payload;
    },
  },

  extraReducers: (builder) =>
    builder
      .addCase(fetchAddress.pending, (state, action) => {
        state.status = "loading";
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.position = action.payload.position;
        state.address = action.payload.address;
        state.status = "idle";
      })
      .addCase(fetchAddress.rejected, (state, action) => {
        state.status = "error";
        state.error = "ye problem tooy dadan dastresi toe dalqak pish oomade";
      }),
});

export const { updateName } = userSlice.actions;
export default userSlice.reducer;
