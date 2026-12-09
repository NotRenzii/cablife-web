// Supabase sends people here from the "Reset your password" email, with a one-time login in the
// address (#access_token=...&type=recovery). This page reads it, removes it from the address bar and
// history straight away, keeps it in memory only, and uses it for just two things:
//   1. save the new password, and
//   2. log the account out everywhere, so a lost or stolen phone is logged out too.
// The publishable key below is the same public key that's inside the app: it is safe to share and
// gives no access on its own. Nothing is stored and nothing is sent anywhere except Supabase.
(function () {
  var SUPABASE_URL = 'https://vdojqllesxnvwqwjeajh.supabase.co';
  var PUBLISHABLE_KEY = 'sb_publishable_xU0VDdCjzCR_iTdijn_KmA_HzmEQzaH';
  var MIN_LENGTH = 8;

  var hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  var query = new URLSearchParams(window.location.search);
  var token = hash.get('type') === 'recovery' ? hash.get('access_token') : null;
  if (window.location.hash || window.location.search) {
    history.replaceState(null, '', window.location.pathname);
  }

  function show(id) {
    ['choose', 'done', 'failed'].forEach(function (section) {
      document.getElementById(section).classList.toggle('hidden', section !== id);
    });
  }

  if (!token || hash.get('error') || query.get('error')) {
    document.title = 'Link expired – CabLife';
    show('failed');
    return;
  }
  show('choose');

  var form = document.getElementById('form');
  var errorBox = document.getElementById('error');
  var saveButton = document.getElementById('save');

  function showError(text) {
    errorBox.textContent = text;
    errorBox.classList.remove('hidden');
  }

  function headers() {
    return {
      apikey: PUBLISHABLE_KEY,
      Authorization: 'Bearer ' + token,
      'Content-Type': 'application/json',
    };
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    errorBox.classList.add('hidden');
    var password = document.getElementById('password').value;
    var confirm = document.getElementById('confirm').value;
    if (password.length < MIN_LENGTH) {
      showError('Choose a password of at least ' + MIN_LENGTH + ' characters.');
      return;
    }
    if (password !== confirm) {
      showError("The two passwords don't match. Please type them again.");
      return;
    }

    saveButton.disabled = true;
    saveButton.textContent = 'Saving…';
    fetch(SUPABASE_URL + '/auth/v1/user', {
      method: 'PUT',
      headers: headers(),
      body: JSON.stringify({ password: password }),
    })
      .then(function (response) {
        if (response.ok) return null;
        return response.json().catch(function () { return {}; }).then(function (body) {
          body.status = response.status;
          return body;
        });
      })
      .then(function (problem) {
        if (!problem) {
          // Log out everywhere. If this fails the password is still changed, so carry on.
          return fetch(SUPABASE_URL + '/auth/v1/logout?scope=global', { method: 'POST', headers: headers() })
            .catch(function () {})
            .then(function () {
              token = null;
              show('done');
            });
        }
        if (problem.status === 401 || problem.status === 403) {
          show('failed');
          return;
        }
        if (problem.error_code === 'same_password') {
          showError('That is your current password. Please choose a different one.');
        } else {
          showError(problem.msg || problem.message || 'Could not save your new password. Please try again.');
        }
        saveButton.disabled = false;
        saveButton.textContent = 'Save new password';
      })
      .catch(function () {
        showError('Could not connect. Check your internet connection and try again.');
        saveButton.disabled = false;
        saveButton.textContent = 'Save new password';
      });
  });
})();
