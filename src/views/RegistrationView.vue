<script setup lang="ts">
import { ref } from 'vue'
import { register } from '../services/registration.service'

const name = ref('')
const email = ref('')
const password = ref('')

const loading = ref(false)
const message = ref('')
const error = ref('')

const submit = async () => {
  loading.value = true
  message.value = ''
  error.value = ''

  try {
    await register({
      name: name.value,
      email: email.value,
      password: password.value
    })

    message.value = 'Регистрация успешно завершена!'

    name.value = ''
    email.value = ''
    password.value = ''

  } catch (e: any) {
    error.value = e.response?.data?.message || 'Ошибка регистрации'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="registration">
    <h1>Регистрация</h1>

    <form @submit.prevent="submit">
      <input v-model="name" placeholder="Имя" required />

      <input
        v-model="email"
        type="email"
        placeholder="Email"
        required
      />

      <input
        v-model="password"
        type="password"
        placeholder="Пароль"
        minlength="6"
        required
      />

      <button type="submit" :disabled="loading">
        {{ loading ? 'Отправка...' : 'Зарегистрироваться' }}
      </button>
    </form>

    <p v-if="message">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<style scoped>
.registration {
  max-width: 350px;
  margin: 100px auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

input, button {
  padding: 12px;
  font-size: 16px;
}

button {
  cursor: pointer;
}

.error {
  color: red;
}
</style>