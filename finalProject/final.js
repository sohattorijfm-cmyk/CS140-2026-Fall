document.getElementById('requestForm').addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const category = document.getElementById('category').value;
  const comments = document.getElementById('comments').value.trim();

  // チェックされた連絡方法を配列にまとめる
  const contact = [];
  document.querySelectorAll('input[name="contact"]:checked').forEach(function (box) {
    contact.push(box.value);
  });

  // 必須チェック
  if (!name || !email || !comments) {
    alert('Name, Email Address, and Your Issue Details cannot be blank.');
    return;
  }

  // 電話番号は入力された場合だけ形式を確認 (例: 808-555-0199)
  if (phone && !/^\d{3}-\d{3}-\d{4}$/.test(phone)) {
    alert('Phone Number must look like 808-555-0199.');
    return;
  }

  if (!category) {
    alert('Please choose a Category of Issue.');
    return;
  }

  const formData = {
    name: name,
    phone: phone,
    email: email,
    contact: contact,
    category: category,
    comments: comments
  };

  console.log(formData);

  const xhr = new XMLHttpRequest();
  xhr.open('GET', 'projectform.json', true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState !== 4) {
      return;
    }
    if (xhr.status === 200) {
      const response = JSON.parse(xhr.responseText);
      document.getElementById('message').textContent = response.message;
      document.getElementById('requestForm').reset();
      alert('Success: ' + name);
    } else {
      alert('Error submitting form.');
    }
  };
  xhr.send();
});