<script>
  // Espera a que la página cargue
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');

    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Evita que se recargue la página

      // Guardar cada campo en variables
      const userData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        balance: document.getElementById('balance').value,
        value: document.getElementById('value').value,
        interest: document.getElementById('interest').value,
        bank: document.getElementById('bank').value,
        owner: document.getElementById('owner').value,
        work: document.getElementById('work').value,
        income: document.getElementById('income').value,
        dependents: document.getElementById('dependents').value,
        age: document.getElementById('age').value,
        debts: document.getElementById('debts').value,
        loans: document.getElementById('loans').value,
        callback: document.getElementById('callback').value
      };

      // Guardar en LocalStorage como JSON
      localStorage.setItem('userData', JSON.stringify(userData));

      // Mensaje de confirmación
      alert('¡Información guardada localmente!');

      // Opcional: limpiar formulario
      form.reset();
    });
  });
</script>
