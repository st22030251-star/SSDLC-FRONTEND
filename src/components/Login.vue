<template>
  <form @submit.prevent="handleLogin">
    <input v-model="email" type="email" placeholder="Email" required />
    <input v-model="password" type="password" placeholder="Contraseña" required />
    <button type="Submit">Iniciar Sesión</button>
  </form>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const email = ref('')
const password = ref('')
const router = useRouter()
const userStore = useUserStore()

const handleLogin = async () => {
  try {
    await userStore.login({ email: email.value, password: password.value })
    await userStore.fetchUser()
    router.push('/incidences')
  } catch (error) {
    console.error('Error al iniciar sesión:', error)
    alert('Login Fallido. Revisa tus credenciales.')
  }
}
</script>
<style scoped>
form {
  max-width: 320px;
  margin: 3rem auto;
  padding: 2rem;
  background: #f3f4f6; /* Gris claro */
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #334155;
}

input[type="email"],
input[type="password"] {
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1.5px solid #cbd5e1; /* Gris suave */
  border-radius: 10px;
  transition: border-color 0.3s ease;
}

input[type="email"]:focus,
input[type="password"]:focus {
  outline: none;
  border-color: #2563eb; /* Azul índigo */
  box-shadow: 0 0 6px rgba(37, 99, 235, 0.5);
}

button[type="submit"] {
  background-color: #2563eb; /* Azul índigo */
  color: white;
  font-weight: 700;
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-size: 1.1rem;
}

button[type="submit"]:hover {
  background-color: #1e40af; /* Azul índigo más oscuro */
}
</style>
