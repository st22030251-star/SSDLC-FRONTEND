<template>
  <div id="principal">
    <button @click="logout">Cerrar Sesión</button><br></br><br></br>
    <button @click="incidenciap">incidences</button><br></br><br></br>
    <form @submit.prevent="addEmployee">
      <div>
        <label>Nombre:</label>
        <input v-model="form.name" type="text" required />
      </div>

      <div>
        <label>Email:</label>
        <input v-model="form.email" type="email" required autocomplete="false" />
      </div>

      <div>
        <label>Puesto:</label>
        <input v-model="form.position" type="text" />
      </div>

      <div>
        <label>Fecha de contratación:</label>
        <input v-model="form.hire_date" type="date" />
      </div>

      <button type="submit">Guardar</button>
    </form>

    <h2>Empleados</h2>
    <ul>
      <li v-for="employee in employees" :key="employee.id">
        {{ employee.name }} - {{ employee.position }} - {{ employee.email }}
      </li>
    </ul>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import Swal from 'sweetalert2'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const userStore = useUserStore()
    const router = useRouter()

    const employees = ref([]);
    const form = ref({
      name: '',
      email: '',
      position: '',
      hire_date: '',
    })

    const loadEmployees = () => {
      axios.get('http://localhost:8000/api/employees')
        .then(response => {
          employees.value = response.data;
        })
        .catch(error => {
          console.error('Error cargando empleados:', error);
        });
    };

    const addEmployee = () => {
      axios.post('http://localhost:8000/api/employees', form.value)
        .then(() => {
          Swal.fire({
            icon: 'success',
            title: 'Empleado agregado',
            text: 'El empleado fue agregado correctamente',
            confirmButtonText: 'Aceptar'
          })
          form.value = { name: '', email: '', position: '', hire_date: '' };
          loadEmployees();
        })
        .catch(error => {
          console.error('Error agregando empleado:', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo agregar el empleado',
            confirmButtonText: 'Aceptar'
          })
        });
    };

    const logout = async () => {
      await userStore.logout()
      router.push('/login')
    }

    const incidenciap = async () => {
      router.push('/incidences')
    }

    onMounted(() => {
      loadEmployees();
    })

    return {
      employees,
      form,
      addEmployee,
      logout,
      incidenciap
    }
  }
}
</script>

<style scoped>
#principal {
  max-width: 500px;
  margin: 2rem auto;
  padding: 2rem;
  background: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

button {
  background-color: #4f46e5; /* Indigo-600 */
  color: white;
  font-weight: 600;
  padding: 0.6rem 1.2rem;
  margin: 0.5rem 0 1rem 0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-size: 1rem;
}

button:hover {
  background-color: #4338ca; /* Indigo-700 */
}

form div {
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: 600;
  margin-bottom: 0.4rem;
  color: #1e293b; /* Slate-800 */
}

input[type="text"],
input[type="email"],
input[type="date"] {
  padding: 0.5rem 0.75rem;
  font-size: 1rem;
  border: 1.5px solid #cbd5e1; /* Slate-300 */
  border-radius: 8px;
  transition: border-color 0.3s ease;
}

input[type="text"]:focus,
input[type="email"]:focus,
input[type="date"]:focus {
  outline: none;
  border-color: #4f46e5; /* Indigo-600 */
  box-shadow: 0 0 5px rgba(79, 70, 229, 0.5);
}

h2 {
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 1.5rem;
  text-align: center;
  color: #4f46e5; /* Indigo-600 */
  font-weight: 700;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  background: white;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  margin-bottom: 0.75rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  font-weight: 500;
  color: #334155;
}
</style>