<script setup>
import { ref, onMounted } from "vue";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

const products = ref([]);

onMounted(async () => {
  const snapshot = await getDocs(collection(db, "products"));
  products.value = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
});
</script>

<template>
  <div>
    <h2>Produse cosmetice</h2>

    <ul>
      <li v-for="product in products" :key="product.id">
        <strong>{{ product.name }}</strong><br />
        Brand: {{ product.brand }}<br />
        Categorie: {{ product.category }}<br />
        Preț: {{ product.price }} lei
      </li>
    </ul>
  </div>
</template>
