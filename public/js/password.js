// "Show password" checkboxes on the login and register pages.
// Each checkbox has data-toggle-password="ID", where ID is the password box it controls.
document.querySelectorAll('[data-toggle-password]').forEach((box) => {
  box.addEventListener('change', () => {
    const input = document.getElementById(box.dataset.togglePassword);
    // type="text" shows the characters, type="password" hides them as dots
    input.type = box.checked ? 'text' : 'password';
  });
});
