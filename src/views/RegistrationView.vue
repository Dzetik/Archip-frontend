<script setup lang="ts">
import { ref } from 'vue'
import { register } from '../services/registration.service'

const name = ref('')
const email = ref('')
const password = ref('')

const loading = ref(false)
const message = ref('')
const error = ref('')
const showPassword = ref(false)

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
  <main class="page">

    <!-- Логотип -->
    <div class="logo">
      <div class="logo-symbol">〰</div>
      <h2>ARHIPILAG</h2>
      <span>MI CRUTIE</span>
    </div>

    <!-- богиня -->
    <div class="hero">
      <img
        src="/images/storm_god.png"
        alt="Полубогиня Штормовая Буря"
        class="character-image"
      />
    </div>

    <!-- Форма регистрации -->
    <section class="registration">

      <div class="top-star">✧</div>

      <div class="content">

        <h1>Регистрация</h1>

        <p class="subtitle">
          Узри рай при жизни.
        </p>

        <div class="divider">
          <span>✧</span>
        </div>

        <form @submit.prevent="submit">

          <!-- ID персонажа -->
          <div class="input-wrapper">
            <span class="icon">♙</span>
            <input
              v-model="name"
              type="text"
              placeholder="ID персонажа"
              required
            />
            <span class="info" title="Введите ID персонажа">i</span>
          </div>

          <!-- Почта -->
          <div class="input-wrapper">
            <span class="icon">✉</span>
            <input
              v-model="email"
              type="email"
              placeholder="Почта"
              required
            />
            <span class="info" title="Введите электронную почту">i</span>
          </div>

          <!-- Пароль -->
          <div class="input-wrapper">
            <span class="icon">♙</span>
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Пароль"
              minlength="6"
              required
            />
            <button
              type="button"
              class="info password-toggle"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? '×' : 'i' }}
            </button>
          </div>

          <!-- Кнопка -->
          <button
            class="submit-button"
            type="submit"
            :disabled="loading"
          >
            ✧
            {{ loading ? 'Отправка...' : 'Зарегистрироваться' }}
            ✧
          </button>

        </form>

        <p v-if="message" class="success">
          {{ message }}
        </p>
        <p v-if="error" class="error">
          {{ error }}
        </p>

        <div class="quote">
          <h2>
            «Пусть буря станет<br />
            твоим проводником»
          </h2>
          <p class="subtitle">
            Ещё одно место для крутой фразы.
          </p>

          <div class="quote-divider">✧</div>
        </div>

      </div>

      <div class="bottom-star">✧</div>

    </section>

    <!-- Возврат на вход -->
     <!--  сразу после буттона @click="$router.push('/login')" -->
    <button class="back-button">
      Вернуться на вход
    </button>

    <img src="/images/storm_wave.png" class="storm-wave" alt="" />

  </main>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap');

* {
  box-sizing: border-box;
}

.page {
  min-height: 100vh;
  width: 100%;
  position: relative;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: flex-end;

  padding: 50px 9%;

  background:
    linear-gradient(
      rgba(3, 12, 25, 0.25),
      rgba(3, 12, 25, 0.45)
    ),
    url('/images/storm_background.png') center / cover no-repeat fixed;

  color: #e8d0ad;
  font-family: 'Cormorant Garamond', serif;
}

/* Логотип */

.logo {
  position: absolute;
  top: 0;
  left: 35px;

  width: 150px;
  height: 220px;

  border: 1px solid #aa9270;
  border-top: none;
  border-radius: 0 0 50px 50px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background: rgba(5, 18, 32, .73);
  z-index: 5;
}

.logo-symbol {
  width: 80px;
  height: 80px;

  border: 1px solid #d5b78e;
  border-radius: 50%;

  display: grid;
  place-items: center;

  font-size: 45px;
}

.logo h2 {
  font-size: 19px;
  letter-spacing: 2px;
  margin: 12px 0 0;
}

.logo span {
  font-size: 10px;
  letter-spacing: 2px;
}

/* Богиня */

.hero {
  position: fixed;
  left: 0%;
  bottom: 0;
  width: 62%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 1;
}

.character-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: bottom center;
  filter: drop-shadow(0 0 25px #397cff);
}

/* Панель регистрации */

.registration {
  position: relative;
  transform: translateY(-50px);
  z-index: 2;

  width: 550px;

  padding: 20px 50px;

  border: 1px solid rgba(194, 162, 119, .65);
  border-radius: 5px 5px 25px 25px;

  background: rgba(5, 18, 32, .88);

  box-shadow:
    0 0 40px rgba(0, 0, 0, .5),
    inset 0 0 40px rgba(52, 94, 143, .1);
}

.content {
  width: 100%;
}

.registration h1 {
  text-align: center;

  font-size: 52px;
  font-weight: 500;

  margin: 0;

  color: #e8cba6;
}

.subtitle {
  text-align: center;

  font-size: 18px;
  font-style: italic;

  color: #cfc3b5;
}

.divider {
  height: 1px;

  background: linear-gradient(
    90deg,
    transparent,
    #bda17b,
    transparent
  );

  margin: 30px 0;

  text-align: center;
}

.divider span {
  position: relative;
  top: -17px;

  background: #081728;

  padding: 0 12px;

  font-size: 25px;
}

/* Поля */

form {
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.input-wrapper {
  height: 52px;

  display: flex;
  align-items: center;

  gap: 18px;

  padding: 0 20px;

  border: 1px solid #536274;
  border-radius: 25px;

  background: rgba(17, 34, 52, .7);

  transition: .3s;
}

.input-wrapper:focus-within {
  border-color: #d6ad77;
  box-shadow: 0 0 15px rgba(214, 173, 119, .2);
}

.icon {
  font-size: 25px;
  color: #e4e6e9;
}

.input-wrapper input {
  flex: 1;

  min-width: 0;

  border: none;
  outline: none;

  background: transparent;

  color: white;

  font-size: 20px;
  font-family: inherit;
}

.input-wrapper input::placeholder {
  color: #8995a2;
}

.info {
  width: 25px;
  height: 25px;

  display: grid;
  place-items: center;

  border: 1px solid #8193a6;
  border-radius: 50%;

  color: #b6c4d2;
  background: transparent;
}

.password-toggle {
  cursor: pointer;
}

/* Кнопка регистрации */

.submit-button {
  height: 62px;
  width: 85%;

  margin: 15px auto 0;

  border: 1px solid #d5ad78;
  border-radius: 40px;

  background: linear-gradient(
    180deg,
    #1c2936,
    #101b29
  );

  color: #e8cfaa;

  font-size: 22px;
  font-family: inherit;

  cursor: pointer;

  box-shadow:
    0 0 15px rgba(211, 166, 100, .25),
    inset 0 0 15px rgba(211, 166, 100, .1);

  transition: .3s;
}

.submit-button:hover {
  box-shadow: 0 0 30px rgba(211, 166, 100, .5);
  transform: translateY(-2px);
}

.submit-button:disabled {
  opacity: .6;
  cursor: wait;
}

.success {
  text-align: center;
  color: #8de6bd;
}

.error {
  text-align: center;
  color: #ff8585;
}

/* Цитата */

.quote {
  text-align: center;
  margin-top: 40px;
}

.quote h2 {
  font-size: 29px;
  font-weight: 500;

  line-height: 1.1;

  color: #e8c69b;
  text-transform: uppercase;
}

.quote-divider {
  color: #d8b98d;
  font-size: 20px;
}

.quote p {
  font-size: 18px;
  color: #b8c0ca;
}

.top-star,
.bottom-star {
  position: absolute;

  left: 50%;

  transform: translateX(-50%);

  font-size: 38px;

  color: #d8b98d;
}

.top-star {
  top: -25px;
}

.bottom-star {
  bottom: -25px;
}

/* Возврат */

.back-button {
  position: absolute;
  top: 235px;
  left: 35px;

  width: 150px;
  height: 56px;

  border: 1px solid #aa9270;
  border-radius: 20px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background: rgba(5, 17, 30, .7);
  color: #d0c3b4;
  z-index: 5;

  font-family: inherit;
  font-size: 17px;

  cursor: pointer;
}

/* Адаптивность */

@media (max-width: 1100px) {
  .hero {
    opacity: .2;
    left: -10%;
  }

  .page {
    justify-content: center;
  }
}

@media (max-width: 650px) {
  .page {
    padding: 110px 15px 85px;
  }

  .back-button {
    width: 100px;
    height: 50px;
    top: 135px;
    left: 15px;
    border-radius: 50px;
  }

  .logo {
    width: 100px;
    height: 125px;
    left: 15px;
  }

  .logo-symbol {
    width: 45px;
    height: 45px;
    font-size: 25px;
  }

  .logo h2 {
    font-size: 13px;
  }

  .logo span {
    font-size: 7px;
  }

  .hero {
    width: 100%;
    opacity: .12;
  }

  .registration {
    width: 100%;
    padding: 35px 18px;
  }

  .registration h1 {
    font-size: 42px;
  }

  .subtitle {
    font-size: 15px;
  }

  .input-wrapper {
    height: 55px;
    gap: 12px;
    padding: 0 13px;
  }

  .input-wrapper input {
    font-size: 16px;
  }

  .submit-button {
    width: 100%;
    font-size: 18px;
  }

  .quote h2 {
    font-size: 23px;
  }
}

.storm-wave {
  position: fixed;
  bottom: -200px;
  left: 0;

  width: 100%;
  height: auto;

  z-index: 9999;
  pointer-events: none;
}
</style>
