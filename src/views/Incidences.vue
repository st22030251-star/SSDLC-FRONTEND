<template>
  <div class="incidence-list">
    <h2>Mis Incidencias</h2>
    <button @click="logout">Cerrar Sesión</button><br /><br />
    <button @click="registro">Control</button><br /><br />

    <router-link to="/generate_incidence">
      <button>Generar Nueva Incidencia</button>
    </router-link>

    <div v-if="incidences.length">
      <div v-for="i in incidences" :key="i.id" class="incidence-item">
        <h3>
          {{ i.type }}
          <span class="status" :class="i.status">{{ i.status }}</span>
        </h3>
        <p><strong>Ubicación:</strong> {{ i.location }}</p>
        <p>{{ i.description }}</p>
        <p v-if="i.attachment">
          <a :href="getFileUrl(i.attachment)" target="_blank">Ver adjunto</a>
        </p>
        <small>Registrado el: {{ formateDate(i.created_at) }}</small>
      </div>
    </div>
    <p v-else>No hay incidencias registradas.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from '@/api/axios'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

const incidences = ref([])
const userStore = useUserStore()
const router = useRouter()

onMounted(async () => {
  try {
    const res = await axios.get('/api/reports')
    incidences.value = res.data
  } catch (error) {
    console.error('Error al obtener reportes:', error)
    router.push('/login')
  }
})

const logout = async () => {
  await userStore.logout()
  router.push('/login')
}

const getFileUrl = (path) => {
  return `http://127.0.0.1:8000/storage/${path}`
}

const formateDate = (datetime) => {
  return new Date(datetime).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const registro = async () => {
  router.push('/control')
}
</script>

<style scoped>
.incidence-list {
  max-width: 800px;
  margin: 2rem auto;
  padding: 1.5rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #334155; /* Gris oscuro suave */
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
}

.incidence-list h2 {
  text-align: center;
  color: #2563eb; /* Azul indigo 600 */
  font-weight: 700;
  margin-bottom: 1.5rem;
  font-size: 2rem;
}

button {
  background-color: #2563eb; /* Indigo 600 */
  color: white;
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 1rem;
  transition: background-color 0.3s ease;
  align-self: flex-start;
}

button:hover {
  background-color: #1e40af; /* Indigo 800 */
}

router-link > button {
  display: inline-block;
}

.incidence-item {
  background: #f3f4f6; /* Gris claro */
  padding: 1.2rem 1.5rem;
  margin-bottom: 1.2rem;
  border-left: 6px solid #2563eb;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.04);
  transition: transform 0.2s ease;
}

.incidence-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.incidence-item h3 {
  font-weight: 700;
  font-size: 1.2rem;
  color: #1e293b;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
}

.status {
  font-size: 0.8rem;
  margin-left: 1rem;
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  text-transform: uppercase;
  font-weight: 700;
  color: #1e293b;
}

.status.pending {
  background-color: #fde68a; /* Amarillo */
}

.status.in_review {
  background-color: #bfdbfe; /* Azul claro */
}

.status.resolved {
  background-color: #bbf7d0; /* Verde claro */
}

.incidence-item p {
  color: #475569;
  margin: 0.3rem 0;
  line-height: 1.4;
}

.incidence-item a {
  color: #2563eb;
  text-decoration: underline;
  font-weight: 600;
  cursor: pointer;
}

.incidence-item small {
  display: block;
  color: #64748b;
  margin-top: 0.8rem;
  font-style: italic;
}

p[v-else] {
  text-align: center;
  color: #64748b;
  font-style: italic;
  margin-top: 2rem;
  font-size: 1.1rem;
}
</style>
