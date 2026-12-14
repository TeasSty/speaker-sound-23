const form = document.querySelector('#request-form')
const car = document.querySelector('#car')
const task = document.querySelector('#task')
const preview = document.querySelector('#preview')
const message = document.querySelector('#message')
const status = document.querySelector('#status')

document.querySelectorAll('[data-choice]').forEach((link) => {
  link.addEventListener('click', () => {
    task.value = 'Подскажите цену и наличие. Интересует: ' + link.dataset.choice
    preview.hidden = true
  })
})

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const fields = [car, task]
  const emptyField = fields.find((field) => !field.value.trim())
  if (emptyField) {
    emptyField.value = ''
    emptyField.reportValidity()
    return
  }

  message.value = 'Здравствуйте! Автомобиль: ' + car.value.trim() + '.\n' + task.value.trim()
  status.textContent = ''
  preview.hidden = false
  message.focus()
})

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value)
    status.textContent = 'Сообщение скопировано. Вставьте его в чат магазина.'
  } catch {
    message.focus()
    message.select()
    status.textContent = 'Текст выделен. Скопируйте его вручную.'
  }
})
