import { configureStore, createSlice } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage'; // localStorage kullanımı için
import { persistReducer, persistStore } from 'redux-persist';
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist/es/constants';

const persistConfig = {
  key: 'product', // Depolama anahtarı
  storage,
};

const productSlice = createSlice({
  name: 'product',
  initialState: { selectedProduct: null },
  reducers: {
    selectProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
  },
});

export const { selectProduct } = productSlice.actions;

// Redux Persist ile sarmalanmış reducer
const persistedReducer = persistReducer(persistConfig, productSlice.reducer);

const store = configureStore({
  reducer: {
    product: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER], // Redux Persist işlemlerini yok say
      },
    }),
});

export const persistor = persistStore(store);
export default store;
